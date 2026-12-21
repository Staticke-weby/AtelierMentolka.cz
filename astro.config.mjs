// @ts-check
import { defineConfig } from 'astro/config';

// Jedinečný identifikátor buildu – v CI ID workflow běhu, lokálně čas spuštění.
// Stejnou hodnotu dostane HTML (data-build-id) i /version.json pro automatickou kontrolu nové verze.
const buildId = process.env.GITHUB_RUN_ID
  ? `${process.env.GITHUB_RUN_ID}-${process.env.GITHUB_RUN_ATTEMPT ?? '1'}`
  : new Date().toISOString();

// https://astro.build/config
export default defineConfig({
  site: 'https://www.ateliermentolka.cz',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  vite: {
    define: {
      __BUILD_ID__: JSON.stringify(buildId),
    },
  },
  // Staré adresy z původního Google Sites webu (s diakritikou) přesměrujeme na nové čisté URL.
  redirects: {
    '/atelier-mentolka': '/',
    '/o-nás': '/o-nas/',
    '/pronájem': '/pronajem/',
    '/obrazy-k-prodeji': '/obrazy/',
    '/proběhlo': '/probehlo/',
    '/proběhlo/akce-v-mentolce-2026': '/probehlo/',
    '/proběhlo/akce-v-mentolce-2025': '/probehlo/',
    '/proběhlo/akce-v-mentolce-2024': '/probehlo/',
    '/proběhlo/akce-v-mentolce-2023': '/probehlo/',
    '/proběhlo/akce-v-mentolce-2022': '/probehlo/',
    '/napsali-o-nás': '/napsali-o-nas/',
    '/storno-podmínky-uhrazených-akcí-a-kurzů': '/storno/',
    '/zpracování-osobních-údajů': '/gdpr/',
    // /rezervace/ je přímý redirect na rezervační systém Reservanto.
    '/rezervace': 'https://booking.reservanto.cz/Modal/?id=18857',
    // Původní „krátké“ slugy kurzů (před zavedením data a času do URL) → nové datumové URL.
    '/kurzy/olejovy-parfem-a-rollon/': '/kurzy/olejovy-parfem-a-rollon-2026-12-12-1400/',
    '/kurzy/zimni-venec/': '/kurzy/zimni-venec-2026-12-19-1300/',
    '/kurzy/vanocni-koule-s-domkem/': '/kurzy/vanocni-koule-s-domkem-2026-12-19-1300/',
    '/kurzy/kurz-liceni-a-pece-o-plet/': '/kurzy/liceni-a-pece-o-plet-2027-01-16-1300/',
    '/kurzy/macrame-sova/': '/kurzy/macrame-sova-2027-01-23-0900/',
    '/kurzy/zazitkova-mozaika-unor/': '/kurzy/zazitkova-mozaika-2027-02-20-0900/',
    '/kurzy/kaligrafie-krasopis/': '/kurzy/kaligrafie-2027-02-25-1700/',
    '/kurzy/zdobeni-dortu/': '/kurzy/zdobeni-dortu-2027-02-27-1400/',
    '/kurzy/hackovana-pulkolova-kabelka/': '/kurzy/hackovana-kabelka-2027-03-13-0900/',
    '/kurzy/zazitkova-mozaika-duben/': '/kurzy/zazitkova-mozaika-2027-04-24-0900/',
  },
  devToolbar: {
    enabled: false,
  },
});
