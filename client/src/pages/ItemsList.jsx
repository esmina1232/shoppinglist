import React, { useEffect, useState } from 'react';
import { api } from '../api';
import ItemForm from './ItemForm.jsx';

export default function ItemsList(){
  const [items,setItems]=useState([]);
  const [loading,setLoading]=useState(true);
  const [editing,setEditing]=useState(null);

  async function load(){
    setLoading(true);
    const res = await api('/api/items');
    setItems(Array.isArray(res)?res:[]);
    setLoading(false);
  }

  useEffect(()=>{ load(); }, []);

  async function remove(id){
    if(!confirm('Delete?')) return;
    await api('/api/items/'+id, { method: 'DELETE' });
    load();
  }

  async function toggleComplete(item){
    await api('/api/items/'+item._id, { method: 'PUT', body: JSON.stringify({ completed: !item.completed }) });
    load();
  }

  return (
    <div>
      <h2>My Shopping List</h2>
      <ItemForm onSaved={load} editing={editing} setEditing={setEditing} />
      {loading ? <div>Loading...</div> : (
        <ul>
          {items.map(it=> (
            <li key={it._id}>
              <input type="checkbox" checked={it.completed} onChange={()=>toggleComplete(it)} />
              <strong>{it.title}</strong> — {it.category}
              <button onClick={()=>setEditing(it)}>Edit</button>
              <button onClick={()=>remove(it._id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
