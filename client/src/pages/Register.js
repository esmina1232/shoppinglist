import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function Register(){
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [err,setErr]=useState(null);
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    try{
      const res = await api('/api/auth/register', {method:'POST', body: JSON.stringify({name,email,password})});
      if (res && res.message) {
        nav('/login');
      } else {
        setErr(res.message || 'Registration failed');
      }
    } catch(e){ setErr('Network error'); }
  }

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={submit}>
        <div><input value={name} onChange={e=>setName(e.target.value)} placeholder="Name"/></div>
        <div><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email"/></div>
        <div><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password"/></div>
        <button>Register</button>
      </form>
      {err && <div style={{color:'red'}}>{err}</div>}
    </div>
  );
}
