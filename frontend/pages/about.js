import Head from 'next/head';
import Header from '../components/Header';

export default function About() {
  return (
    <div>
      <Head>
        <title>Про компанію — ДніпроАвтоклімат</title>
      </Head>
      <Header />
      <main style={{ padding: 20 }}>
        <h2>Про нас</h2>
        <p>Інформація про компанію тут.</p>
      </main>
    </div>
  );
}
