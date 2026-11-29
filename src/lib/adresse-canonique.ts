/**
 * Adresse canonique d'une page : celle que les moteurs de recherche doivent retenir.
 * Utilisée à la fois par la balise <link rel="canonical"> et par le plan du site (sitemap.xml),
 * pour que les deux annoncent toujours la même adresse.
 *
 * L'accueil a pour adresse la racine du site (« / ») et non « /index.html » : c'est l'adresse
 * des liens qui viennent d'Eidos-Simul, de Skopéo et de l'ancienne adresse GitHub, et celle
 * que Google choisit quand les deux affichent la même page (« Page en double » dans la
 * Search Console).
 */
export function adresseCanonique(page: string, site: URL | string | undefined): string {
    return new URL(page === 'index.html' ? './' : page, site).href;
}
