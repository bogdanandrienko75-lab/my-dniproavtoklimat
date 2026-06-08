import Head from 'next/head';
import Header from '../../components/Header';
import ProductCard from '../../components/ProductCard';
import axios from 'axios';

export default function Catalog({ products, settings }) {
  const title = settings?.seo_catalog_title || 'Каталог — ДніпроАвтоклімат';
  const description = settings?.seo_catalog_description || 'Каталог кліматичного обладнання для комерційного транспорту.';

  return (
    <div>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Head>
      <Header settings={settings} />
      <main style={{ padding: 20 }}>
        <h2>Каталог товарів</h2>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </main>
    </div>
  );
}

export async function getServerSideProps() {
  try {
    const [resProducts, resSettings] = await Promise.all([
      axios.get('http://localhost:4000/api/products'),
      axios.get('http://localhost:4000/api/settings')
    ]);
    return { props: { products: resProducts.data, settings: resSettings.data } };
  } catch (err) {
    return { props: { products: [], settings: {} } };
  }
}
