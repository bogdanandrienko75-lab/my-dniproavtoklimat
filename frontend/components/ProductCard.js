import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div style={{ width: 280, border: '1px solid #eee', padding: 12, borderRadius: 8 }}>
      <div style={{ height: 160, background: '#f5f5f5', marginBottom: 8 }}>
        {product.images && product.images[0] ? <img src={product.images[0]} alt={product.alt || product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : null}
      </div>
      <h3>{product.title}</h3>
      <p>{product.short_description}</p>
      <div style={{ display: 'flex', gap: 8 }}>
        <Link href={`/catalog/${product.slug}`}><button>Детальніше</button></Link>
      </div>
    </div>
  );
}
