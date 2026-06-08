import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../../components/Header';
import { Table, Button, Modal, Form, Input } from 'antd';

export default function AdminCategories() {
  const [data, setData] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const fetch = async () => {
    const res = await axios.get('http://localhost:4000/api/admin/categories', { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '' } });
    setData(res.data);
  };

  useEffect(() => { fetch(); }, []);

  const remove = async (id) => {
    if (!confirm('Видалити категорію?')) return;
    await axios.delete(`http://localhost:4000/api/admin/categories/${id}`, { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '' } });
    fetch();
  };

  const columns = [
    { title: 'ID', dataIndex: 'id' },
    { title: 'Назва', dataIndex: 'name' },
    { title: 'Slug', dataIndex: 'slug' },
    { title: 'Дії', render: r => <div><Button onClick={() => { setEditing(r); setModalOpen(true); }}>Редагувати</Button><Button danger onClick={() => remove(r.id)}>Видалити</Button></div> }
  ];

  return (
    <div>
      <Header />
      <main style={{ padding: 20 }}>
        <h2>Категорії — Адмінка</h2>
        <Button type="primary" onClick={() => { setEditing(null); setModalOpen(true); }} style={{ marginBottom: 12 }}>Додати категорію</Button>
        <Table rowKey="id" dataSource={data} columns={columns} />

        <Modal open={modalOpen} onCancel={() => setModalOpen(false)} footer={null} title={editing ? 'Редагувати' : 'Додати категорію'}>
          <CategoryForm initial={editing} onDone={() => { setModalOpen(false); fetch(); }} />
        </Modal>
      </main>
    </div>
  );
}

function CategoryForm({ initial, onDone }) {
  const [form] = Form.useForm();
  useEffect(() => { if (initial) form.setFieldsValue(initial); }, [initial]);

  const submit = async (values) => {
    if (initial) {
      await axios.put(`http://localhost:4000/api/admin/categories/${initial.id}`, values, { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '' } });
    } else {
      await axios.post('http://localhost:4000/api/admin/categories', values, { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '' } });
    }
    onDone();
  };

  return (
    <Form form={form} layout="vertical" onFinish={submit}>
      <Form.Item name="name" label="Назва" rules={[{ required: true }]}><Input /></Form.Item>
      <Form.Item name="slug" label="Slug"><Input /></Form.Item>
      <Form.Item name="image" label="Image URL"><Input /></Form.Item>
      <Form.Item><Button htmlType="submit" type="primary">Зберегти</Button></Form.Item>
    </Form>
  );
}
