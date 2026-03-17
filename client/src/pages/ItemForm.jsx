import React, { useEffect, useState } from 'react';
import { api } from '../api';

export default function ItemForm({ onSaved, editing, setEditing }){
  const [title,setTitle]=useState('');
  const [category,setCategory]=useState('General');

  useEffect(()=>{
    if(editing){ setTitle(editing.title); setCategory(editing.category || 'General'); }
    else { setTitle(''); setCategory('General'); }
  }, [editing]);

  async function submit(e){
    e.preventDefault();
    if(editing){
      await api('/api/items/'+editing._id, { method: 'PUT', body: JSON.stringify({ title, category }) });
      setEditing(null);
    } else {
      await api('/api/items', { method: 'POST', body: JSON.stringify({ title, category }) });
    }
    setTitle(''); setCategory('General');
    onSaved();
  }

  return (
    <form onSubmit={submit} style={{ marginBottom: 20 }}>
      <input placeholder="Item title" value={title} onChange={e=>setTitle(e.target.value)} required />
      <input placeholder="Category" value={category} onChange={e=>setCategory(e.target.value)} />
      <button>{editing ? 'Save' : 'Add'}</button>
      {editing && <button type="button" onClick={()=>setEditing(null)}>Cancel</button>}
    </form>
  );
}
