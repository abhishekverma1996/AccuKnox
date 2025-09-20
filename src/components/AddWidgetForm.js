import React,{useState} from 'react';

const AddWidgetForm=({onAdd})=>{
    const [name,setName] = useState('');
    const [text,setText] = useState('');

const handleSubmit=(e)=>{
    e.preventDefault();
    if(!name || !text) return;
    onAdd({id:Date.now().toString(),name,text});
    setName('');
    setText('');
}
return (
    <form onSubmit={handleSubmit} style={{ marginTop: '10px' }}>
      <input placeholder="Widget Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Widget Text" value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit">+ Add Widget</button>
    </form>
);
};

export default AddWidgetForm;