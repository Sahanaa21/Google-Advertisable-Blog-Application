import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    await register(name, email, password);
    window.location.href = '/';
  };

  return (
    <form onSubmit={submit} className="space-y-3 max-w-md">
      <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Name" className="border px-3 py-2 rounded w-full" />
      <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" className="border px-3 py-2 rounded w-full" />
      <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" className="border px-3 py-2 rounded w-full" />
      <button className="px-4 py-2 rounded bg-gray-900 text-white">Register</button>
    </form>
  );
}