/** Plan du site pour les moteurs de recherche (déclaré dans public/robots.txt) */
import type { APIRoute } from 'astro';
import { adresseCanonique } from '../lib/adresse-canonique';
import { toutesLesFiches } from '../lib/serveur/fiches';

export const GET: APIRoute = ({ site }) => {
    const fiches = toutesLesFiches();
    // <lastmod> : date de mise à jour du contenu (champ « miseAJour » de chaque fiche). L'accueil
    // présente toutes les fiches : il prend la date de la plus récente.
    const derniereMiseAJour = fiches.map((fiche) => fiche.miseAJour).reduce((a, b) => (a > b ? a : b));
    const pages: { loc: string; lastmod: string; priority: string; changefreq?: string }[] = [
        {
            loc: adresseCanonique('index.html', site),
            lastmod: derniereMiseAJour,
            priority: '1.0',
            changefreq: 'weekly',
        },
        ...fiches.map((fiche) => ({
            loc: adresseCanonique(`${fiche.slug}.html`, site),
            lastmod: fiche.miseAJour,
            priority: '0.8',
        })),
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
    .map(
        ({ loc, lastmod, priority, changefreq }) => `   <url>
      <loc>${loc}</loc>
      <lastmod>${lastmod}</lastmod>
      <priority>${priority}</priority>${changefreq ? `\n      <changefreq>${changefreq}</changefreq>` : ''}
   </url>`,
    )
    .join('\n')}
</urlset>
`;
    return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
