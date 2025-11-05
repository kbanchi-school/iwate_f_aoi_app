import React, { useState } from 'react';

interface PasswordModalProps {
  onClose: () => void;
  onSubmit: (password: string) => void;
}

const PasswordModal: React.FC<PasswordModalProps> = ({ onClose, onSubmit }) => {
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(password);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl w-full max-w-sm p-8 animate-fade-in-up border border-white/50">
        <h2 className="text-2xl font-bold text-center mb-4 text-slate-800">先生用パスワード</h2>
        <p className="text-center text-slate-600 mb-6">先生用アカウントに切り替えるには、パスワードを入力してください。</p>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="password-input" className="sr-only">パスワード</label>
            <input
              id="password-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300/80 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white/80"
              placeholder="パスワード"
              autoFocus
            />
          </div>
          
          <div className="flex justify-end space-x-3">
            <button type="button" onClick={onClose} className="px-5 py-2 bg-slate-200 text-slate-800 font-semibold rounded-lg hover:bg-slate-300 transition-all duration-200">キャンセル</button>
            <button type="submit" className="px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg">OK</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PasswordModal;