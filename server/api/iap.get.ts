import { COUNTRIES } from '../utils/countries';

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

interface IapItem {
  name: string;
  formattedPrice: string;
}

interface CountryIapResult {
  code: string;
  name: string;
  flag: string;
  iaps: IapItem[];
}

function parseIaps(html: string): IapItem[] {
  const iaps: IapItem[] = [];

  // Apple embeds IAP data in an Annotation block titled "In-App Purchases" (or localized)
  // Format: "title":"In-App Purchases","summary":"...","items":[{"$kind":"AnnotationItem","textPairs":[["Name","Price"],...]}]
  const sectionRegex = /"title":"(?:In.App Purchases|Achats int[^"]*|Compras dentro de la app[^"]*|In-App-K[^"]*|Acquisti in-app[^"]*|App.?[^"]*[Kk][^"]*)"[^}]*"textPairs":\[((?:\["[^"]*","[^"]*"\](?:,\["[^"]*","[^"]*"\])*))\]/;
  const match = html.match(sectionRegex);

  if (match) {
    const pairRegex = /\["([^"]+)","([^"]+)"\]/g;
    let pairMatch;
    while ((pairMatch = pairRegex.exec(match[1])) !== null) {
      iaps.push({
        name: pairMatch[1],
        formattedPrice: pairMatch[2].replace(/\u00a0/g, ' ')
      });
    }
  }

  // Fallback: if scoped search failed, try first textPairs block in the page
  if (iaps.length === 0) {
    const fallback = html.match(/"textPairs":\[((?:\["[^"]*","[^"]*"\](?:,\["[^"]*","[^"]*"\])*))\]/);
    if (fallback) {
      const pairRegex = /\["([^"]+)","([^"]+)"\]/g;
      let pairMatch;
      while ((pairMatch = pairRegex.exec(fallback[1])) !== null) {
        iaps.push({
          name: pairMatch[1],
          formattedPrice: pairMatch[2].replace(/\u00a0/g, ' ')
        });
      }
    }
  }

  // Deduplicate by name+price
  const seen = new Set<string>();
  return iaps.filter(item => {
    const key = `${item.name}|${item.formattedPrice}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

async function fetchCountryIap(id: string, country: typeof COUNTRIES[0]): Promise<CountryIapResult | null> {
  try {
    const url = `https://apps.apple.com/${country.code.toLowerCase()}/app/id${id}`;
    const html = await $fetch<string>(url, {
      headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' },
      timeout: 10000,
      responseType: 'text'
    });

    const iaps = parseIaps(html);
    if (iaps.length === 0) return null;

    return {
      code: country.code,
      name: country.name,
      flag: country.flag,
      iaps
    };
  } catch (e) {
    // skip failed country
  }
  return null;
}

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const id = String(query.id || '').replace(/\D/g, '');

  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Missing app ID' });
  }

  // Get app info from iTunes API
  let appInfo = null;
  try {
    const infoRes = await $fetch<any>(`https://itunes.apple.com/lookup?id=${id}&country=US`, {
      responseType: 'json',
      timeout: 8000
    });
    if (infoRes.resultCount > 0) {
      const app = infoRes.results[0];
      appInfo = {
        name: app.trackName,
        seller: app.sellerName || app.artistName,
        genre: app.primaryGenreName,
        icon: app.artworkUrl512 || app.artworkUrl100,
        url: app.trackViewUrl
      };
    }
  } catch (e) {}

  if (!appInfo) {
    throw createError({ statusCode: 404, statusMessage: 'App not found' });
  }

  // Fetch IAPs for all countries in batches of 10
  const results: CountryIapResult[] = [];
  const batchSize = 10;

  for (let i = 0; i < COUNTRIES.length; i += batchSize) {
    const batch = COUNTRIES.slice(i, i + batchSize);
    const batchResults = await Promise.all(
      batch.map(c => fetchCountryIap(id, c))
    );
    batchResults.forEach(r => { if (r) results.push(r); });
  }

  // Collect all unique IAP names across countries
  const iapNames = [...new Set(results.flatMap(r => r.iaps.map(i => i.name)))];

  return {
    appInfo,
    iapNames,
    results,
    total: results.length
  };
});
