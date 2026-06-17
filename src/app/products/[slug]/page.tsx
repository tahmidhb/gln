import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { products, getProductBySlug } from '@/lib/products-data';
import ProductPageClient from './ProductPageClient';

// Static generation for SEO
export function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }));
}

// Dynamic metadata for each product (SEO gold)
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Product Not Found — GLN' };

  return {
    title: `${product.name} | ${product.brand} — GLN Glow Like Nothing`,
    description: `${product.description} Buy ${product.name} by ${product.brand} (${product.origin}) for ৳${product.price}. Cash on delivery across Bangladesh. 100% authentic.`,
    keywords: [product.brand, product.name, product.category, 'Bangladesh', 'Dhaka', 'k-beauty', ...product.tags],
    openGraph: {
      title: `${product.name} — ${product.brand} | GLN`,
      description: product.description,
      images: [{ url: product.images[0].src, width: 1200, height: 630, alt: product.images[0].alt }],
      type: 'website',
    },
    other: {
      // JSON-LD structured data for Google Shopping
      'application/ld+json': JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        brand: { '@type': 'Brand', name: product.brand },
        description: product.longDescription,
        image: product.images.map(i => i.src),
        offers: {
          '@type': 'Offer',
          price: product.price,
          priceCurrency: 'BDT',
          availability: product.stock > 0
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
          seller: { '@type': 'Organization', name: 'Glow Like Nothing (GLN)' },
        },
      }),
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <>
      {/* JSON-LD for Google Search (structured data) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            brand: { '@type': 'Brand', name: product.brand },
            description: product.longDescription,
            image: product.images.map(i => i.src),
            offers: {
              '@type': 'Offer',
              price: product.price,
              priceCurrency: 'BDT',
              availability: product.stock > 0
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
            },
          }),
        }}
      />
      <ProductPageClient product={product} />
    </>
  );
}
