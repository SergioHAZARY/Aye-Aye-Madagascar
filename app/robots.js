// robots.txt. Google ne le lit qu'a la racine d'un domaine : il sert sur
// aye-aye-madagascar.web.app (Firebase) ; sur la copie GitHub Pages (sous-
// dossier), il est ignore.
import { ADRESSE_SITE } from './lib/seo';

export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: ADRESSE_SITE + '/sitemap.xml',
  };
}
