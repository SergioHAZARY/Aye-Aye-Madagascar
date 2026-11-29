import PageCategorie from '../components/PageCategorie';
import { metaPage } from '@/app/lib/seo';

export const metadata = metaPage('/enfant/', {
  title: 'Enfant — Aye-Aye Madagascar',
  description: 'Tee-shirts, manches longues et débardeurs Aye-Aye Madagascar pour enfants, en coton 100 %, '
    + 'avec les dessins de nos collections : lémuriens, baobab, tortue, djembe…',
});

export default function PageEnfant() {
  return <PageCategorie slug="enfant" />;
}
