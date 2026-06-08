import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../../components/Header';
import { Table, Button, Modal, Form, Input } from 'antd';

export default function AdminServices() {
  const [data, setData] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [file, setFile] = useState(null);

  const fetch = async () => {
    const res = await axios.get('http://localhost:4000/api/admin/services', { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '' } });
    setData(res.data);
  };

  useEffect(() => { fetch(); }, []);

  const remove = async (id) => {
    if (!confirm('Видалити послугу?')) return;
    await axios.delete(`http://localhost:4000/api/admin/services/${id}`, { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '' } });
    fetch();
  };

  const columns = [
    { title: 'ID', dataIndex: 'id' },
    { title: 'Назва', dataIndex: 'title' },
    { title: 'Ціна', dataIndex: 'price_label' },
    { title: 'Дії', render: r => <div><Button onClick={() => { setEditing(r); setModalOpen(true); }}>Редагувати</Button><Button danger onClick={() => remove(r.id)}>Видалити</Button></div> }
  ];

  return (
    <div>
      <Header />
      <main style={{ padding: 20 }}>
        <h2>Послуги — Адмінка</h2>
        <Button type="primary" onClick={() => { setEditing(null); setModalOpen(true); }} style={{ marginBottom: 12 }}>Додати послугу</Button>
        <Table rowKey="id" dataSource={data} columns={columns} />

        <Modal open={modalOpen} onCancel={() => setModalOpen(false)} footer={null} title={editing ? 'Редагувати' : 'Додати послугу'}>
          <ServiceForm initial={editing} file={file} setFile={setFile} onDone={() => { setModalOpen(false); fetch(); }} />
        </Modal>
      </main>
    </div>
  );
}

function ServiceForm({ initial, file, setFile, onDone }) {
  const [form] = Form.useForm();
  useEffect(() => { if (initial) form.setFieldsValue(initial); }, [initial]);

  const submit = async (values) => {
    const formData = new FormData();
    Object.keys(values).forEach(k => { if (values[k] !== undefined && values[k] !== null) formData.append(k, values[k]); });
    if (file) formData.append('image', file);
    if (initial) {
      await axios.put(`http://localhost:4000/api/admin/services/${initial.id}`, formData, { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '' } });
    } else {
      await axios.post('http://localhost:4000/api/admin/services', formData, { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '' } });
    }
    onDone();
  };

  return (
    <Form form={form} layout="vertical" onFinish={submit}>
      <Form.Item name="title" label="Назва" rules={[{ required: true }]}><Input /></Form.Item>
      <Form.Item name="slug" label="Slug"><Input /></Form.Item>
      <Form.Item name="description" label="Опис"><Input /></Form.Item>
      <Form.Item name="price_label" label="Ціна (підпис)"><Input /></Form.Item>
      <Form.Item name="seo_title" label="SEO Title"><Input /></Form.Item>
      <Form.Item name="seo_description" label="SEO Description"><Input.TextArea rows={2} /></Form.Item>
      <div>
        <label>Зображення</label>
        <input type="file" onChange={e => setFile(e.target.files[0])} />
      </div>
      <Form.Item style={{ marginTop: 12 }}><Button htmlType="submit" type="primary">Зберегти</Button></Form.Item>
    </Form>
  );
}
