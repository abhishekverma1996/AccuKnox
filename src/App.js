import React,{useState,useEffect} from 'react';
import Category from './components/Category';
import AddWidgetModal from './components/AddWidgetModal';
import initialData from './data/initialdata.json';
import './App.css';

function App() {
const [categories,setCategories] = useState([]);
const [searchterm,setSearchTerm] = useState('');
const [showGlobal,setShowGlobal] = useState(false);

useEffect(()=>{
const stored = localStorage.getItem('dashboard_categories');
if(stored){
 try { setCategories(JSON.parse(stored)); } catch { setCategories(initialData.categories); }
} else {
 setCategories(initialData.categories);
}
},[]);

const handleAddWidget =(categoryId,newWidget)=>{
const updated = categories.map(cat=>{
 if(cat.id === categoryId){
  return {...cat,widgets:[...cat.widgets, newWidget]};
 }
 return cat;
});
setCategories(updated);
};

useEffect(()=>{
if(categories && categories.length){
  localStorage.setItem('dashboard_categories', JSON.stringify(categories));
}
},[categories]);

const handleDeleteWidget =(categoryId,widgetId)=>{
const updated = categories.map(cat=>{
 if(cat.id === categoryId){
  return {...cat,widgets:cat.widgets.filter(w=>w.id !== widgetId)};
 }
 return cat;
});
setCategories(updated);
};

const filteredCategories = categories.map(cat => ({
    ...cat,
    widgets: cat.widgets.filter(w =>
      w.name.toLowerCase().includes(searchterm.toLowerCase()) ||
      w.text.toLowerCase().includes(searchterm.toLowerCase())
    )
  }));

  return (
    <div className="app-container">
      <div className="topbar">
        <div className="title">CNAPP Dashboard</div>
        <div className="toolbar">
          <input
            className="search"
            type="text"
            placeholder="Search anything..."
            value={searchterm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="add-btn" onClick={()=>setShowGlobal(true)}>Add Widget</button>
          <button className="add-btn" onClick={()=>{ localStorage.removeItem('dashboard_categories'); setCategories(initialData.categories); }}>Reset</button>
          <select className="select" defaultValue="Last 2 days">
            <option>Last 1 day</option>
            <option>Last 2 days</option>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
          </select>
        </div>
      </div>

      {filteredCategories.map(category => (
        <Category
          key={category.id}
          category={category}
          onAddWidget={handleAddWidget}
          onDeleteWidget={handleDeleteWidget}
        />
      ))}

      <AddWidgetModal
        open={showGlobal}
        onClose={()=>setShowGlobal(false)}
        onConfirm={(categoryId, widget)=>{ handleAddWidget(categoryId, widget); setShowGlobal(false); }}
        mode="global"
        categories={categories}
      />

    </div>
  );
};

export default App;
