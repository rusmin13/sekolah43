
import React, { useState } from 'react';

interface LoginProps {
  onLoginSuccess: () => void;
  onCancel: () => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess, onCancel }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Password sesuai permintaan user
    if (password === '0123456') {
      onLoginSuccess();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-indigo-900 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-8 text-center bg-indigo-50 border-b border-indigo-100">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-3xl mx-auto mb-4">
            <i className="fas fa-lock"></i>
          </div>
          <h2 className="text-2xl font-bold text-indigo-900">Admin Editor</h2>
          <p className="text-indigo-600">Silakan masukkan kode akses untuk mengedit konten.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8">
          <div className="mb-6">
            <label className="block text-gray-700 font-bold mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password..."
              className={`w-full px-4 py-3 rounded-xl bg-gray-50 border-2 focus:outline-none transition-all ${error ? 'border-red-400 animate-shake' : 'border-transparent focus:border-indigo-500'}`}
              autoFocus
            />
            {error && <p className="text-red-500 text-sm mt-2">Password salah!</p>}
          </div>
          
          <div className="flex flex-col gap-3">
            <button 
              type="submit" 
              className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-all shadow-lg"
            >
              Login Editor
            </button>
            <button 
              type="button" 
              onClick={onCancel}
              className="w-full text-gray-500 font-medium py-2 hover:text-gray-700 transition-all"
            >
              Kembali ke Website
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
