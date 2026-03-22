import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getBusinessBySlug } from '@/lib/demo-data';
import { CatalogView } from '@/components/CatalogView';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Genera metadata dinámica por negocio (SEO + compartir en redes)
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const business = getBusinessBySlug(slug);

  if (!business) {
    return { title: 'No encontrado' };
  }

  return {
    title: `${business.name} — ${business.description}`,
    description: `Explora el catálogo de ${business.name}. ${business.products.length} productos disponibles.`,
    openGraph: {
      title: business.name,
      description: business.description,
      type: 'website',
    },
  };
}

export default async function BusinessPage({ params }: PageProps) {
  const { slug } = await params;
  const business = getBusinessBySlug(slug);

  if (!business) {
    notFound();
  }

  return <CatalogView business={business} />;
}
