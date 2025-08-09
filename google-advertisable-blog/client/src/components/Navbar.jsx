import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav className="border-b bg-white">
      <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
        <Link to="/" className="font-semibold">Ad Blog</Link>
        <div className="flex items-center gap-4">
          <Link to="/blogs" className="hover:underline">Blogs</Link>
          {user ? (
            <>
              <Link to="/create" className="hover:underline">Create</Link>
              <Link to="/dashboard" className="hover:underline">Dashboard</Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="hover:underline">Admin</Link>
              )}
              <button onClick={logout} className="px-3 py-1 rounded bg-gray-800 text-white">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:underline">Login</Link>
              <Link to="/register" className="hover:underline">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}