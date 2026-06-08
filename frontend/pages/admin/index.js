import Head from 'next/head';
import Header from '../../components/Header';

export default function Admin() {
  return (
    <div>
      <Head>
        <title>Адмінка — ДніпроАвтоклімат</title>
      </Head>
      <Header />
      <main style={{ padding: 20 }}>
        <h2>Адміністративна панель</h2>
        <p>Посилання:</p>
        <ul>
          <li><a href="/admin/products">Товари</a></li>
          <li><a href="/admin/requests">Заявки</a></li>
          <li><a href="/admin/categories">Категорії</a></li>
          <li><a href="/admin/services">Послуги</a></li>
          <li><a href="/admin/settings">Налаштування сайту</a></li>
        </ul>
      </main>
    </div>
  );
}
