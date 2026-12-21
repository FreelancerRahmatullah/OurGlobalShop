import { useEffect } from 'react';

// Google Search-এ Star Rating ও Price Rich Snippet দেখানোর জন্য ডায়নামিক JSON-LD Schema
export default function ProductSeoSchema({ product }) {
  useEffect(() => {
    if (!product) return;

    const schemaData = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.title,
      description: product.description || 'Verified digital business setup and integration solution by OurGlobalShop.',
      image: product.images?.[0] || 'https://ourglobalshop.com',
      brand: { '@type': 'Brand', name: 'OurGlobalShop' },
      offers: {
        '@type': 'Offer',
        url: `https://ourglobalshop.com/${product.id}`,
        priceCurrency: 'USD',
        price: Number(product.price || 65).toFixed(2),
        availability: 'https://schema.org'
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: String(product.rating || '4.9'),
        reviewCount: String(product.reviews || '35')
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'ogs-product-schema';
    script.text = JSON.stringify(schemaData);

    const old = document.getElementById('ogs-product-schema');
    if (old) old.remove();
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById('ogs-product-schema');
      if (el) el.remove();
    };
  }, [product]);

  return null;
}
