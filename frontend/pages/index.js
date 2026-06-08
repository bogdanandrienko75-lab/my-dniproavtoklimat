import Head from 'next/head';
import Link from 'next/link';
import { Button } from 'antd';
import Header from '../components/Header';
import axios from 'axios';

export default function Home({ settings }) {
  const title = settings?.seo_home_title || 'ДніпроАвтоклімат — ремонт, монтаж та продаж';
  const description = settings?.seo_home_description || 'Рефрижератори, автокондиціонери, автономні опалювачі, холодильні установки. Діагностика, сервіс, монтаж та гарантія.';

  return (
    <div>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Head>
      <Header settings={settings} />
      <main style={{ padding: '40px' }}>
        <h1>{settings?.main_page_text || 'ДніпроАвтоклімат — ремонт, монтаж та продаж кліматичного обладнання для комерційного транспорту'}</h1>
        <p>{description}</p>
        <div style={{ marginTop: 20 }}>
          <Button type="primary" style={{ marginRight: 10 }}>Залишити заявку</Button>
          <Link href="/catalog"><Button>Перейти в каталог</Button></Link>
        </div>
      </main>
    </div>
  );
}

export async function getServerSideProps() {
  try {
    const res = await axios.get('http://localhost:4000/api/settings');
    return { props: { settings: res.data } };
  } catch (err) {
    return { props: { settings: {} } };
  }
}
