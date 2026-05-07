// src/components/Login.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, signup } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    let result;
    if (isLogin) {
      result = await login(email, password);
    } else {
      if (!name.trim()) {
        setError('Bestie, tell me ur name first! ✨');
        setLoading(false);
        return;
      }
      result = await signup(name, email, password);
    }

    if (!result.success) {
      setError(result.error);
    }
    setLoading(false);
  };

  const quotes = [
    "lock in bestie 🔥",
    "no cap, u got this 💪",
    "main character energy only 👑",
    "let's get this bread 🍞",
    "periodt! ✨"
  ];

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-indigo-700 p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 w-96 shadow-2xl">
        <div className="text-center mb-6">
          <div className="text-6xl mb-2">🎯</div>
          <h1 className="text-4xl font-bold text-white">FONZY</h1>
          <p className="text-purple-200 text-sm mt-1">focus-frenzy 🔥</p>
          <p className="text-purple-300 text-xs mt-2 italic">{randomQuote}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="ur vibe name ✨"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
              required
            />
          )}
          <input
            type="email"
            placeholder="email id 📧"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
            required
          />
          <input
            type="password"
            placeholder="password 🤫"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
            required
          />

          {error && (
            <div className="bg-red-500/20 text-red-200 text-sm p-2 rounded-lg text-center">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
          >
            {loading ? '⏳ loading...' : (isLogin ? '🚀 let\'s lock in' : '💪 start the grind')}
          </button>
        </form>

        <div className="text-center mt-6">
          <p className="text-purple-200 text-sm">
            {isLogin ? "new bestie? " : "already a bestie? "}
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              className="text-white font-semibold hover:underline"
            >
              {isLogin ? 'sign up here ✨' : 'log in here 🎯'}
            </button>
          </p>
        </div>

        <div className="text-center mt-4">
          <p className="text-purple-300 text-xs">
            ⚡ no cap, this is the productivity bestie u needed
          </p>
        </div>
      </div>
    </div>
  );
}