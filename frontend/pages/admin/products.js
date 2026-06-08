import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../../components/Header';
import { Table, Button, Modal, Form, Input, Select } from 'antd';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const fetch = async () => {
    setLoading(true);
    const res = await axios.get('http://localhost:4000/api/admin/products', { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '' } });
    setProducts(res.data);
    setLoading(false);
  };

  useEffect(() => { fetch(); }, []);

  const remove = async (id) => {
    if (!confirm('Видалити?')) return;
    await axios.delete(`http://localhost:4000/api/admin/products/${id}`, { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '' } });
    fetch();
  };

  const columns = [
    { title: 'ID', dataIndex: 'id' },
    { title: 'Назва', dataIndex: 'title' },
    { title: 'Категорія', render: r => r.category ? r.category.name : '' },
    { title: 'Ціна', dataIndex: 'price' },
    { title: 'Дії', render: r => <div><Button onClick={() => { setEditing(r); setModalOpen(true); }}>Редагувати</Button><Button danger onClick={() => remove(r.id)}>Видалити</Button></div> }
  ];

  return (
    <div>
      <Header />
      <main style={{ padding: 20 }}>
        <h2>Товари — Адмінка</h2>
        <Button type="primary" onClick={() => { setEditing(null); setModalOpen(true); }} style={{ marginBottom: 12 }}>Додати товар</Button>
        <Table rowKey="id" dataSource={products} columns={columns} loading={loading} />

        <Modal open={modalOpen} onCancel={() => setModalOpen(false)} footer={null} title={editing ? 'Редагувати' : 'Додати товар'}>
          <ProductForm initial={editing} onDone={() => { setModalOpen(false); fetch(); }} />
        </Modal>
      </main>
    </div>
  );
}

function ProductForm({ initial, onDone }) {
  const [form] = Form.useForm();
  const [files, setFiles] = useState([]);

  useEffect(() => { if (initial) form.setFieldsValue(initial); }, [initial]);

  const submit = async () => {
    const values = await form.validateFields();
    const formData = new FormData();
    Object.keys(values).forEach(k => {
      if (values[k] !== undefined && values[k] !== null) formData.append(k, values[k]);
    });
    files.forEach(f => formData.append('images', f));

    const headers = { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '' };

    if (initial) {
      await axios.put(`http://localhost:4000/api/admin/products/${initial.id}`, formData, { headers });
    } else {
      await axios.post('http://localhost:4000/api/admin/products', formData, { headers });
    }
    onDone();
  };

  return (
    <Form form={form} layout="vertical" onFinish={submit} initialValues={{ availability: 'в наявності' }}>
      <Form.Item name="title" label="Назва" rules={[{ required: true }]}><Input /></Form.Item>
      <Form.Item name="slug" label="Slug"><Input /></Form.Item>
      <Form.Item name="short_description" label="Короткий опис"><Input /></Form.Item>
      <Form.Item name="price" label="Ціна"><Input /></Form.Item>
      <Form.Item name="availability" label="Наявність"><Select options={[{label:'в наявності', value:'в наявності'}, {label:'під замовлення', value:'під замовлення'}]} /></Form.Item>
      <div>
        <label>Зображення</label>
        <input type="file" multiple onChange={e => setFiles(Array.from(e.target.files))} />
      </div>
      <Form.Item style={{ marginTop: 12 }}><Button htmlType="submit" type="primary">Зберегти</Button></Form.Item>
    </Form>
  );
}
