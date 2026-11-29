// Plan du site pour Google (sitemap.xml), genere au build a partir du
// catalogue : toute nouvelle page produit, modele ou collection y entre seule.
// A declarer dans Google Search Console : <ADRESSE_SITE>/sitemap.xml
import { COLLECTIONS, MODELES, PRODUITS } from './data/catalogue';
import { adresseComplete } from './lib/seo';

export const dynamic = 'force-static';

export default function sitemap() {
  const pages = [
    ['/', 1],
    ['/modeles/', 0.9], ['/collections/', 0.9],
    ['/homme/', 0.8], ['/femme/', 0.8], ['/enfant/', 0.8], ['/produits/', 0.7],
    ['/about/', 0.6], ['/contact/', 0.6],
    ...MODELES.map((m) => ['/modeles/' + m.slug + '/', 0.7]),
    ...COLLECTIONS.map((c) => ['/collections/' + c.slug + '/', 0.7]),
    ...PRODUITS.map((p) => ['/produit/' + p.slug + '/', 0.8]),
  ];
  return pages.map(([adresse, priority]) => ({ url: adresseComplete(adresse), priority }));
}
