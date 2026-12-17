import { projectsData } from '@/utlits/data/projectData';
import { SITE_URL, pageMetadata, excerpt, jsonLd } from '@/utlits/data/site';
import { notFound } from 'next/navigation';
import ProjectClient from './ProjectClient';

// Cette fonction génère les routes statiques
export async function generateStaticParams() {
    return projectsData.map((project) => ({
        slug: project.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const project = projectsData.find(p => p.slug === slug);
    if (!project) return {};
    return pageMetadata({
        title: project.title,
        description: excerpt(project.description),
        path: `/projet/${project.slug}/`,
        ogType: 'article',
        // Carte générée par ./opengraph-image.js
        ogImage: {
            url: `/projet/${project.slug}/opengraph-image`,
            width: 1200,
            height: 630,
            alt: `${project.title} — Daniel Vale`,
        },
    });
}

// Image principale en WebP 1280 px (variante générée par scripts/optimize-images.mjs)
const webpOf = (src) => src.replace(/^\/images\/(.+)\.(jpe?g|png)$/i, '/_img/$1-1280.webp');

// Composant serveur
export default async function SingleProjectPage({ params }) {
    const { slug } = await params;
    const index = projectsData.findIndex(p => p.slug === slug);

    if (index === -1) {
        return notFound();
    }

    const project = projectsData[index];
    // Même ordre que la grille (du plus récent au plus ancien), en boucle
    const next = projectsData[(index - 1 + projectsData.length) % projectsData.length];

    const url = `${SITE_URL}/projet/${project.slug}/`;
    const structuredData = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CreativeWork',
                '@id': `${url}#projet`,
                name: project.title,
                description: project.description,
                url,
                image: `${SITE_URL}${webpOf(project.src)}`,
                dateCreated: String(project.year),
                genre: project.category,
                inLanguage: 'fr-CH',
                author: { '@id': `${SITE_URL}/#person` },
                // Pas d'organisation si le « client » n'est que le nom du projet
                ...(project.client && project.client.toLowerCase() !== project.title.toLowerCase() && {
                    sourceOrganization: { '@type': 'Organization', name: project.client },
                }),
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
                    { '@type': 'ListItem', position: 2, name: 'Projets', item: `${SITE_URL}/works/` },
                    { '@type': 'ListItem', position: 3, name: project.title, item: url },
                ],
            },
        ],
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
            <ProjectClient
                project={project}
                next={{ slug: next.slug, title: next.title }}
            />
        </>
    );
}
