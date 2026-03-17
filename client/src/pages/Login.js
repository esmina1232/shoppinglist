import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState(null);
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    try{
      const res = await api('/api/auth/login', {method: 'POST', body: JSON.stringify({email,password})});
      if (res.token) {
        localStorage.setItem('token', res.token);
        nav('/');
      } else {
        setErr(res.message || 'Login failed');
      }
    } catch(e){ setErr('Network error'); }
  }

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <div><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email"/></div>
        <div><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password"/></div>
        <button>Login</button>
      </form>
      {err && <div style={{color:'red'}}>{err}</div>}
    </div>
  );
}
