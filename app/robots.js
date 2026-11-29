// robots.txt. Google ne le lit qu'a la racine d'un domaine : sur
// sergiohazary.github.io/Aye-Aye-Madagascar/ il est ignore, mais il servira
// tel quel le jour ou le site aura son propre nom de domaine.
import { ADRESSE_SITE } from './lib/seo';

export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: ADRESSE_SITE + '/sitemap.xml',
  };
}
