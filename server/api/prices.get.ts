import { COUNTRIES } from '../utils/countries';

async function fetchCountryPrice(id, country) {
  try {
    const res = await $fetch(`https://itunes.apple.com/lookup?id=${id}&country=${country.code}`, {
      responseType: 'json',
      timeout: 8000
    });
    if (res.resultCount > 0) {
      const app = res.results[0];
      return {
        code: country.code,
        name: country.name,
        flag: country.flag,
        price: app.price || 0,
        formattedPrice: app.formattedPrice || 'Gratuit',
        currency: app.currency || 'USD'
      };
    }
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

  // First get app info
  let appInfo = null;
  try {
    const infoRes = await $fetch(`https://itunes.apple.com/lookup?id=${id}&country=US`, {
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

  // Fetch all countries in batches of 15
  const results = [];
  const batchSize = 15;

  for (let i = 0; i < COUNTRIES.length; i += batchSize) {
    const batch = COUNTRIES.slice(i, i + batchSize);
    const batchResults = await Promise.all(
      batch.map(c => fetchCountryPrice(id, c))
    );
    batchResults.forEach(r => { if (r) results.push(r); });
  }

  return {
    appInfo,
    results,
    total: results.length
  };
});
