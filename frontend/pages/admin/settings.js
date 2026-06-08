import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../../components/Header';
import { Form, Input, Button } from 'antd';

export default function AdminSettings() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const fetch = async () => {
    setLoading(true);
    const res = await axios.get('http://localhost:4000/api/admin/settings', { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '' } });
    form.setFieldsValue(res.data);
    setLoading(false);
  };

  useEffect(() => { fetch(); }, []);

  const submit = async (values) => {
    await axios.put('http://localhost:4000/api/admin/settings', values, { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '' } });
    alert('Збережено');
  };

  const uploadFile = async (file) => {
    const fd = new FormData();
    fd.append('file', file);
    const res = await axios.post('http://localhost:4000/api/admin/upload', fd, { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '', 'Content-Type': 'multipart/form-data' } });
    return res.data.url;
  };

  const handleLogo = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const url = await uploadFile(f);
    form.setFieldValue('logo_url', url);
  };

  const handleFavicon = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const url = await uploadFile(f);
    form.setFieldValue('favicon_url', url);
  };

  return (
    <div>
      <Header />
      <main style={{ padding: 20 }}>
        <h2>Налаштування сайту</h2>
        <Form form={form} layout="vertical" onFinish={submit} disabled={loading}>
          <Form.Item name="phone" label="Телефон"><Input /></Form.Item>
          <Form.Item name="email" label="Email"><Input /></Form.Item>
          <Form.Item name="address" label="Адреса"><Input /></Form.Item>
          <Form.Item name="telegram" label="Telegram (посилання)"><Input /></Form.Item>
          <Form.Item name="viber" label="Viber (посилання)"><Input /></Form.Item>
          <Form.Item name="whatsapp" label="WhatsApp (посилання)"><Input /></Form.Item>
          <Form.Item name="logo_url" label="Logo URL"><Input /></Form.Item>
          <Form.Item name="favicon_url" label="Favicon URL"><Input /></Form.Item>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
            <div>
              <label>Завантажити логотип</label>
              <input type="file" accept="image/*" onChange={handleLogo} />
            </div>
            <div>
              <label>Завантажити favicon</label>
              <input type="file" accept="image/*" onChange={handleFavicon} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
            <div>
              <img src={form.getFieldValue('logo_url') || ''} alt="logo" style={{ height: 48 }} />
            </div>
            <div>
              <img src={form.getFieldValue('favicon_url') || ''} alt="favicon" style={{ height: 24 }} />
            </div>
          </div>
          <Form.Item name="main_page_text" label="Текст на головній"><Input.TextArea rows={4} /></Form.Item>
          <h3>SEO для головної</h3>
          <Form.Item name="seo_home_title" label="SEO Title"><Input /></Form.Item>
          <Form.Item name="seo_home_description" label="SEO Description"><Input.TextArea rows={3} /></Form.Item>
          <Form.Item><Button htmlType="submit" type="primary">Зберегти налаштування</Button></Form.Item>
        </Form>
      </main>
    </div>
  );
}
