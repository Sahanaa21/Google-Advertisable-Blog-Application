import { useMemo, useState } from 'react';
import api from '../api/client';

export default function CreateBlog() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const Quill = useMemo(() => typeof window === 'object' ? require('react-quill') : null, []);

  const submit = async (e) => {
    e.preventDefault();
    const tagArr = tags.split(',').map((t) => t.trim()).filter(Boolean);
    await api.post('/api/posts', { title, content, tags: tagArr, visibility: 'public' });
    window.location.href = '/blogs';
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="border px-3 py-2 rounded w-full" />
      {Quill ? <Quill.default theme="snow" value={content} onChange={setContent} /> : <textarea value={content} onChange={(e)=>setContent(e.target.value)} className="border px-3 py-2 rounded w-full h-40" />}
      <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="tags (comma separated)" className="border px-3 py-2 rounded w-full" />
      <button className="px-4 py-2 rounded bg-blue-600 text-white">Publish</button>
    </form>
  );
}