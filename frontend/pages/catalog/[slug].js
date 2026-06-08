import Head from 'next/head';
import Header from '../../components/Header';
import axios from 'axios';
import RequestForm from '../../components/RequestForm';

export default function ProductPage({ product, settings }) {
  if (!product) return <div>Не знайдено</div>;
  const title = product.seo_title || `${product.title} — ДніпроАвтоклімат`;
  const description = product.seo_description || settings?.seo_home_description || product.short_description || '';
  return (
    <div>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Head>
      <Header settings={settings} />
      <main style={{ padding: 20 }}>
        <h1>{product.title}</h1>
        <p>{product.short_description}</p>
        <p>Ціна: {product.price || 'Ціну уточнюйте'}</p>
        <RequestForm defaultItemTitle={product.title} />
      </main>
    </div>
  );
}

export async function getServerSideProps(context) {
  const { slug } = context.params;
  try {
    const [resProduct, resSettings] = await Promise.all([
      axios.get(`http://localhost:4000/api/products/${slug}`),
      axios.get('http://localhost:4000/api/settings')
    ]);
    return { props: { product: resProduct.data, settings: resSettings.data } };
  } catch (err) {
    return { props: { product: null } };
  }
}
