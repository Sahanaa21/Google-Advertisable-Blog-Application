import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../api/client';

export default function BlogList() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page') || 1);
  const q = searchParams.get('q') || '';

  useEffect(() => {
    (async () => {
      const { data } = await api.get('/api/posts', { params: { page, q } });
      setItems(data.items);
      setTotal(data.total);
    })();
  }, [page, q]);

  const updateQuery = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value); else next.delete(key);
    setSearchParams(next);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input value={q} onChange={(e) => updateQuery('q', e.target.value)} placeholder="Search..." className="border px-3 py-2 rounded w-full" />
      </div>
      <ul className="divide-y bg-white rounded border">
        {items.map((p) => (
          <li key={p._id} className="p-4">
            <Link to={`/blogs/${p._id}`} className="text-lg font-medium hover:underline">{p.title}</Link>
            <div className="text-sm text-gray-500">by {p.author?.name || 'Unknown'}</div>
          </li>
        ))}
      </ul>
      <div className="flex justify-between items-center">
        <button disabled={page<=1} onClick={() => updateQuery('page', String(page-1))} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>
        <span>Page {page}</span>
        <button disabled={items.length===0 || (page*10)>=total} onClick={() => updateQuery('page', String(page+1))} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
      </div>
    </div>
  );
}