import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../../components/Header';
import { Table, Button, Select } from 'antd';

export default function AdminRequests() {
  const [data, setData] = useState([]);

  const fetch = async () => {
    const res = await axios.get('http://localhost:4000/api/admin/requests', { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '' } });
    setData(res.data);
  };

  useEffect(() => { fetch(); }, []);

  const changeStatus = async (id, status) => {
    await axios.put(`http://localhost:4000/api/admin/requests/${id}`, { status }, { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '' } });
    fetch();
  };

  const remove = async (id) => {
    if (!confirm('Видалити заявку?')) return;
    await axios.delete(`http://localhost:4000/api/admin/requests/${id}`, { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_TOKEN || '' } });
    fetch();
  };

  const columns = [
    { title: 'Дата', dataIndex: 'createdAt', render: d => new Date(d).toLocaleString() },
    { title: 'Ім\'я', dataIndex: 'name' },
    { title: 'Телефон', dataIndex: 'phone' },
    { title: 'Місто', dataIndex: 'city' },
    { title: 'Товар/Послуга', dataIndex: 'item_title' },
    { title: 'Статус', render: r => <Select value={r.status} onChange={v => changeStatus(r.id, v)} options={[{label:'нова', value:'нова'},{label:'в роботі', value:'в роботі'},{label:'виконана', value:'виконана'},{label:'скасована', value:'скасована'}]} /> },
    { title: 'Дії', render: r => <Button danger onClick={() => remove(r.id)}>Видалити</Button> }
  ];

  return (
    <div>
      <Header />
      <main style={{ padding: 20 }}>
        <h2>Заявки — Адмінка</h2>
        <Table rowKey="id" dataSource={data} columns={columns} />
      </main>
    </div>
  );
}
