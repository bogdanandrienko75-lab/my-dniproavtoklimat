import Head from 'next/head';
import Header from '../components/Header';
import axios from 'axios';

export default function Services({ services, settings }) {
  const title = settings?.seo_services_title || 'Послуги — ДніпроАвтоклімат';
  const description = settings?.seo_services_description || 'Послуги: ремонт рефрижераторів, автокондиціонерів, монтаж, діагностика.';

  return (
    <div>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Head>
      <Header settings={settings} />
      <main style={{ padding: 20 }}>
        <h2>Наші послуги</h2>
        <div>
          {services.map(s => (
            <div key={s.id} style={{ padding: 12, borderBottom: '1px solid #eee' }}>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export async function getServerSideProps() {
  try {
    const [resServices, resSettings] = await Promise.all([
      axios.get('http://localhost:4000/api/services'),
      axios.get('http://localhost:4000/api/settings')
    ]);
    return { props: { services: resServices.data, settings: resSettings.data } };
  } catch (err) {
    return { props: { services: [], settings: {} } };
  }
}
