const COUNTRIES = [
  { code: "DZ", name: "Algérie", flag: "🇩🇿" }, { code: "AO", name: "Angola", flag: "🇦🇴" },
  { code: "AI", name: "Anguilla", flag: "🇦🇮" }, { code: "AG", name: "Antigua-et-Barbuda", flag: "🇦🇬" },
  { code: "AR", name: "Argentine", flag: "🇦🇷" }, { code: "AM", name: "Arménie", flag: "🇦🇲" },
  { code: "AU", name: "Australie", flag: "🇦🇺" }, { code: "AT", name: "Autriche", flag: "🇦🇹" },
  { code: "AZ", name: "Azerbaïdjan", flag: "🇦🇿" }, { code: "BH", name: "Bahreïn", flag: "🇧🇭" },
  { code: "BB", name: "Barbade", flag: "🇧🇧" }, { code: "BY", name: "Biélorussie", flag: "🇧🇾" },
  { code: "BE", name: "Belgique", flag: "🇧🇪" }, { code: "BZ", name: "Belize", flag: "🇧🇿" },
  { code: "BM", name: "Bermudes", flag: "🇧🇲" }, { code: "BO", name: "Bolivie", flag: "🇧🇴" },
  { code: "BW", name: "Botswana", flag: "🇧🇼" }, { code: "BR", name: "Brésil", flag: "🇧🇷" },
  { code: "VG", name: "Îles Vierges GB", flag: "🇻🇬" }, { code: "BN", name: "Brunei", flag: "🇧🇳" },
  { code: "BG", name: "Bulgarie", flag: "🇧🇬" }, { code: "BF", name: "Burkina Faso", flag: "🇧🇫" },
  { code: "KH", name: "Cambodge", flag: "🇰🇭" }, { code: "CM", name: "Cameroun", flag: "🇨🇲" },
  { code: "CA", name: "Canada", flag: "🇨🇦" }, { code: "CV", name: "Cap-Vert", flag: "🇨🇻" },
  { code: "KY", name: "Îles Caïmans", flag: "🇰🇾" }, { code: "TD", name: "Tchad", flag: "🇹🇩" },
  { code: "CL", name: "Chili", flag: "🇨🇱" }, { code: "CN", name: "Chine", flag: "🇨🇳" },
  { code: "CO", name: "Colombie", flag: "🇨🇴" }, { code: "CG", name: "Congo", flag: "🇨🇬" },
  { code: "CR", name: "Costa Rica", flag: "🇨🇷" }, { code: "HR", name: "Croatie", flag: "🇭🇷" },
  { code: "CY", name: "Chypre", flag: "🇨🇾" }, { code: "CZ", name: "Tchéquie", flag: "🇨🇿" },
  { code: "DK", name: "Danemark", flag: "🇩🇰" }, { code: "DM", name: "Dominique", flag: "🇩🇲" },
  { code: "DO", name: "Rép. Dominicaine", flag: "🇩🇴" }, { code: "EC", name: "Équateur", flag: "🇪🇨" },
  { code: "EG", name: "Égypte", flag: "🇪🇬" }, { code: "SV", name: "El Salvador", flag: "🇸🇻" },
  { code: "EE", name: "Estonie", flag: "🇪🇪" }, { code: "SZ", name: "Eswatini", flag: "🇸🇿" },
  { code: "FJ", name: "Fidji", flag: "🇫🇯" }, { code: "FI", name: "Finlande", flag: "🇫🇮" },
  { code: "FR", name: "France", flag: "🇫🇷" }, { code: "GA", name: "Gabon", flag: "🇬🇦" },
  { code: "GM", name: "Gambie", flag: "🇬🇲" }, { code: "GE", name: "Géorgie", flag: "🇬🇪" },
  { code: "DE", name: "Allemagne", flag: "🇩🇪" }, { code: "GH", name: "Ghana", flag: "🇬🇭" },
  { code: "GR", name: "Grèce", flag: "🇬🇷" }, { code: "GD", name: "Grenade", flag: "🇬🇩" },
  { code: "GT", name: "Guatemala", flag: "🇬🇹" }, { code: "GW", name: "Guinée-Bissau", flag: "🇬🇼" },
  { code: "GY", name: "Guyana", flag: "🇬🇾" }, { code: "HN", name: "Honduras", flag: "🇭🇳" },
  { code: "HK", name: "Hong Kong", flag: "🇭🇰" }, { code: "HU", name: "Hongrie", flag: "🇭🇺" },
  { code: "IS", name: "Islande", flag: "🇮🇸" }, { code: "IN", name: "Inde", flag: "🇮🇳" },
  { code: "ID", name: "Indonésie", flag: "🇮🇩" }, { code: "IE", name: "Irlande", flag: "🇮🇪" },
  { code: "IL", name: "Israël", flag: "🇮🇱" }, { code: "IT", name: "Italie", flag: "🇮🇹" },
  { code: "JM", name: "Jamaïque", flag: "🇯🇲" }, { code: "JP", name: "Japon", flag: "🇯🇵" },
  { code: "JO", name: "Jordanie", flag: "🇯🇴" }, { code: "KZ", name: "Kazakhstan", flag: "🇰🇿" },
  { code: "KE", name: "Kenya", flag: "🇰🇪" }, { code: "KR", name: "Corée du Sud", flag: "🇰🇷" },
  { code: "KW", name: "Koweït", flag: "🇰🇼" }, { code: "KG", name: "Kirghizistan", flag: "🇰🇬" },
  { code: "LA", name: "Laos", flag: "🇱🇦" }, { code: "LV", name: "Lettonie", flag: "🇱🇻" },
  { code: "LB", name: "Liban", flag: "🇱🇧" }, { code: "LR", name: "Libéria", flag: "🇱🇷" },
  { code: "LT", name: "Lituanie", flag: "🇱🇹" }, { code: "LU", name: "Luxembourg", flag: "🇱🇺" },
  { code: "MO", name: "Macao", flag: "🇲🇴" }, { code: "MG", name: "Madagascar", flag: "🇲🇬" },
  { code: "MW", name: "Malawi", flag: "🇲🇼" }, { code: "MY", name: "Malaisie", flag: "🇲🇾" },
  { code: "MV", name: "Maldives", flag: "🇲🇻" }, { code: "ML", name: "Mali", flag: "🇲🇱" },
  { code: "MT", name: "Malte", flag: "🇲🇹" }, { code: "MR", name: "Mauritanie", flag: "🇲🇷" },
  { code: "MU", name: "Maurice", flag: "🇲🇺" }, { code: "MX", name: "Mexique", flag: "🇲🇽" },
  { code: "FM", name: "Micronésie", flag: "🇫🇲" }, { code: "MD", name: "Moldavie", flag: "🇲🇩" },
  { code: "MN", name: "Mongolie", flag: "🇲🇳" }, { code: "ME", name: "Monténégro", flag: "🇲🇪" },
  { code: "MS", name: "Montserrat", flag: "🇲🇸" }, { code: "MA", name: "Maroc", flag: "🇲🇦" },
  { code: "MZ", name: "Mozambique", flag: "🇲🇿" }, { code: "MM", name: "Myanmar", flag: "🇲🇲" },
  { code: "NA", name: "Namibie", flag: "🇳🇦" }, { code: "NR", name: "Nauru", flag: "🇳🇷" },
  { code: "NP", name: "Népal", flag: "🇳🇵" }, { code: "NL", name: "Pays-Bas", flag: "🇳🇱" },
  { code: "NZ", name: "Nouvelle-Zélande", flag: "🇳🇿" }, { code: "NI", name: "Nicaragua", flag: "🇳🇮" },
  { code: "NE", name: "Niger", flag: "🇳🇪" }, { code: "NG", name: "Nigeria", flag: "🇳🇬" },
  { code: "MK", name: "Macédoine du Nord", flag: "🇲🇰" }, { code: "NO", name: "Norvège", flag: "🇳🇴" },
  { code: "OM", name: "Oman", flag: "🇴🇲" }, { code: "PK", name: "Pakistan", flag: "🇵🇰" },
  { code: "PW", name: "Palaos", flag: "🇵🇼" }, { code: "PA", name: "Panama", flag: "🇵🇦" },
  { code: "PG", name: "Papouasie-N.-Guinée", flag: "🇵🇬" }, { code: "PY", name: "Paraguay", flag: "🇵🇾" },
  { code: "PE", name: "Pérou", flag: "🇵🇪" }, { code: "PH", name: "Philippines", flag: "🇵🇭" },
  { code: "PL", name: "Pologne", flag: "🇵🇱" }, { code: "PT", name: "Portugal", flag: "🇵🇹" },
  { code: "QA", name: "Qatar", flag: "🇶🇦" }, { code: "RO", name: "Roumanie", flag: "🇷🇴" },
  { code: "RU", name: "Russie", flag: "🇷🇺" }, { code: "RW", name: "Rwanda", flag: "🇷🇼" },
  { code: "KN", name: "Saint-Kitts", flag: "🇰🇳" }, { code: "LC", name: "Sainte-Lucie", flag: "🇱🇨" },
  { code: "VC", name: "Saint-Vincent", flag: "🇻🇨" }, { code: "ST", name: "São Tomé", flag: "🇸🇹" },
  { code: "SA", name: "Arabie Saoudite", flag: "🇸🇦" }, { code: "SN", name: "Sénégal", flag: "🇸🇳" },
  { code: "RS", name: "Serbie", flag: "🇷🇸" }, { code: "SC", name: "Seychelles", flag: "🇸🇨" },
  { code: "SL", name: "Sierra Leone", flag: "🇸🇱" }, { code: "SG", name: "Singapour", flag: "🇸🇬" },
  { code: "SK", name: "Slovaquie", flag: "🇸🇰" }, { code: "SI", name: "Slovénie", flag: "🇸🇮" },
  { code: "SB", name: "Îles Salomon", flag: "🇸🇧" }, { code: "ZA", name: "Afrique du Sud", flag: "🇿🇦" },
  { code: "ES", name: "Espagne", flag: "🇪🇸" }, { code: "LK", name: "Sri Lanka", flag: "🇱🇰" },
  { code: "SR", name: "Suriname", flag: "🇸🇷" }, { code: "SE", name: "Suède", flag: "🇸🇪" },
  { code: "CH", name: "Suisse", flag: "🇨🇭" }, { code: "TW", name: "Taïwan", flag: "🇹🇼" },
  { code: "TJ", name: "Tadjikistan", flag: "🇹🇯" }, { code: "TZ", name: "Tanzanie", flag: "🇹🇿" },
  { code: "TH", name: "Thaïlande", flag: "🇹🇭" }, { code: "TN", name: "Tunisie", flag: "🇹🇳" },
  { code: "TR", name: "Turquie", flag: "🇹🇷" }, { code: "TM", name: "Turkménistan", flag: "🇹🇲" },
  { code: "TC", name: "Turks-et-Caïcos", flag: "🇹🇨" }, { code: "UG", name: "Ouganda", flag: "🇺🇬" },
  { code: "UA", name: "Ukraine", flag: "🇺🇦" }, { code: "AE", name: "Émirats arabes unis", flag: "🇦🇪" },
  { code: "GB", name: "Royaume-Uni", flag: "🇬🇧" }, { code: "US", name: "États-Unis", flag: "🇺🇸" },
  { code: "UY", name: "Uruguay", flag: "🇺🇾" }, { code: "UZ", name: "Ouzbékistan", flag: "🇺🇿" },
  { code: "VE", name: "Venezuela", flag: "🇻🇪" }, { code: "VN", name: "Viêt Nam", flag: "🇻🇳" },
  { code: "YE", name: "Yémen", flag: "🇾🇪" }, { code: "ZW", name: "Zimbabwe", flag: "🇿🇼" }
];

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
