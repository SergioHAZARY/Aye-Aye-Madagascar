// Referencement (Google) et apercu des liens partages (Facebook, WhatsApp).
//
// Rien ici ne s'affiche sur le site : ce sont des balises <meta>, <link> et
// des donnees structurees lues par les moteurs de recherche et les reseaux.
//
// ADRESSE_SITE est l'adresse publique principale du site, sans « / » final :
// Firebase Hosting (aye-aye-madagascar.web.app, demande du proprietaire). La
// copie sur GitHub Pages y renvoie aussi (balise canonical) : pour Google, un
// seul site. Pour un autre nom de domaine, la changer ici (ou definir
// NEXT_PUBLIC_SITE_URL au build).
import { BASE } from './chemin';

export const ADRESSE_SITE = (process.env.NEXT_PUBLIC_SITE_URL
  || 'https://aye-aye-madagascar.web.app').replace(/\/$/, '');

const NOM = 'Aye-Aye Madagascar';

// Image d'apercu par defaut : la banniere d'accueil, en paysage (1760×800).
const IMAGE_DEFAUT = '/assets/images/banniere/principale-large.jpg';

// '/homme/' ou chemin('/assets/…') -> adresse complete. Les chemins du
// catalogue portent deja le prefixe BASE : on le retire avant de completer.
export function adresseComplete(adresse) {
  const relative = BASE && adresse.startsWith(BASE + '/') ? adresse.slice(BASE.length) : adresse;
  return ADRESSE_SITE + relative;
}

// Metadonnees d'une page : titre, description, adresse canonique, apercu.
//   metaPage('/homme/', { title, description, image, index })
// `image` : chemin d'une image du site (facultatif) ; `index: false` pour les
// pages personnelles (panier, compte…) que Google n'a pas a montrer.
export function metaPage(adresse, { title, description, image, index = true }) {
  const url = adresseComplete(adresse);
  return {
    title,
    ...(description ? { description } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'fr_FR',
      siteName: NOM,
      url,
      title,
      ...(description ? { description } : {}),
      images: [adresseComplete(image || IMAGE_DEFAUT)],
    },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}

// Donnees structurees (schema.org), inserees dans un <script type="application/ld+json">.
export function DonneesStructurees({ donnees }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify n'echappe pas « < » : on le fait, pour qu'aucun texte
      // ne puisse fermer la balise <script>.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees).replace(/</g, '\\u003c') }}
    />
  );
}

export function donneesMarque(contact) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: NOM,
    url: ADRESSE_SITE + '/',
    logo: ADRESSE_SITE + '/assets/images/logo-aye-aye.png',
    email: contact.email,
    sameAs: [contact.facebook],
  };
}

export function donneesProduit(produit, categorie) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: produit.nom,
    description: produit.description,
    image: produit.galerie.map(adresseComplete),
    color: produit.couleur,
    category: categorie.nom,
    material: 'Coton',
    brand: { '@type': 'Brand', name: NOM },
    url: adresseComplete('/produit/' + produit.slug + '/'),
  };
}
