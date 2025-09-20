import React,{useState,useEffect} from 'react';
import Modal from './Modal';

const AddWidgetModal = ({ open, onClose, onConfirm, mode = 'category', categories = [], defaultCategoryId }) => {
const [name,setName] = useState('');
const [text,setText] = useState('');
const [selected,setSelected] = useState(true);
const [targetCategoryId,setTargetCategoryId] = useState(defaultCategoryId || (categories[0]?.id || ''));

useEffect(() => {
  if (!open) return;
  const fallbackId = mode === 'global' ? (categories[0]?.id || '') : '';
  setTargetCategoryId(defaultCategoryId || fallbackId);
  setName('');
  setText('');
  setSelected(true);
}, [open, defaultCategoryId, mode]);

const canConfirm = name && text && selected;

return (
<Modal
open={open}
onClose={onClose}
title="Add Widget"
footer={(
<>
<button className="btn ghost" onClick={onClose}>Cancel</button>
<button className={`btn primary${!canConfirm ? ' disabled' : ''}`} onClick={() => {
  if(!canConfirm) return;
  const base = { id: Date.now().toString(), name, text };
  const catId = mode === 'global' ? targetCategoryId : (defaultCategoryId || '');
  const cat = categories.find(c => c.id === catId);
  const title = (cat?.title || '').toLowerCase();
  const isCspm = catId === 'cspm' || title.includes('cspm');
  const isCwpp = catId === 'cwpp' || title.includes('cwpp');
  const chart = isCspm
    ? { type: 'donut', segments: [ { label: 'Connected', value: 2, color: '#3b82f6' }, { label: 'Not Connected', value: 2, color: '#e5e7eb' } ] }
    : isCwpp
      ? { type: 'stacked', parts: [ { label: 'Critical', value: 2, color: '#ef4444' }, { label: 'High', value: 3, color: '#f59e0b' }, { label: 'Low', value: 5, color: '#10b981' } ] }
      : undefined;
  const widget = chart ? { ...base, chart } : base;
  if (mode === 'global') { onConfirm(catId, widget); } else { onConfirm(widget); }
}}>Confirm</button>
</>
)}
>
{/* Add widget form */}

{mode === 'global' && (
  <label style={{ fontSize: 12, display: 'block', marginBottom: 10 }}>Select Category
    <select className="modal-input" value={targetCategoryId} onChange={(e)=>setTargetCategoryId(e.target.value)}>
      {categories.map(c => (
        <option key={c.id} value={c.id}>{c.title}</option>
      ))}
    </select>
  </label>
)}

<div style={{ border: '1px solid #e5e7eb', borderRadius: 6, overflow: 'hidden', marginBottom: 10 }}>
<label style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', fontSize: 12 }}>
<input type="checkbox" checked={selected} onChange={(e)=>setSelected(e.target.checked)} />
<span>Cloud Accounts</span>
</label>
<label style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', fontSize: 12, borderTop: '1px solid #eef2f7' }}>
<input type="checkbox" disabled />
<span>Cloud Account Risk Assessment</span>
</label>
</div>

<label style={{ fontSize: 12 }}>Widget Name
<input type="text" autoFocus className="modal-input" value={name} onChange={(e)=>setName(e.target.value)} />
</label>

<label style={{ fontSize: 12, display: 'block', marginTop: 10 }}>Widget Text
<input type="text" className="modal-input" value={text} onChange={(e)=>setText(e.target.value)} />
</label>
</Modal>
);
};

export default AddWidgetModal;

