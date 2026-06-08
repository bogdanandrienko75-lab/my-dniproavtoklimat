import Link from 'next/link';

export default function Header({ settings = {} }) {
  const logo = settings.logo_url;
  const phone = settings.phone || '+38 (0xx) xxx-xx-xx';
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', padding: 16, borderBottom: '1px solid #eee', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {logo ? <img src={logo} alt="logo" style={{ height: 48 }} /> : <div style={{ fontWeight: 'bold', color: '#0a58ca' }}>ДніпроАвтоклімат</div>}
          <nav>
            <Link href="/">Головна</Link> | <Link href="/catalog">Каталог</Link> | <Link href="/services">Послуги</Link> | <Link href="/about">Про компанія</Link>
          </nav>
        </div>
      </div>
      <div>
        <a href={`tel:${phone}`}>{phone}</a>
      </div>
    </header>
  );
}
