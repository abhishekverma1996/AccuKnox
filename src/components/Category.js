import React,{useState} from 'react';
import AddWidgetModal from './AddWidgetModal';
import Widget from './Widget';

const Category = ({ category, onAddWidget, onDeleteWidget }) => {
const [showForm,setShowForm] = useState(false);
return (
<div className="section">
<div className="section-header">
<div className="section-title">{category.title}</div>
<button className="add-btn" onClick={() => setShowForm(true)}>+ Add Widget</button>
</div>
<div className="grid">
{category.widgets.length === 0 && (
<div className="card span-6">
<div className="empty-box">No graph data available</div>
</div>
)}
{category.widgets.map((widget) => (
<Widget
key={widget.id}
widget={widget}
onDelete={() => onDeleteWidget(category.id, widget.id)}
/>
))}
  {/* Add button at the end */}
  <div className="add-card">
  <button className="add-btn" onClick={() => setShowForm(true)}>+ Add Widget</button>
  </div>
</div>
<AddWidgetModal
open={showForm}
onClose={() => setShowForm(false)}
onConfirm={(newWidget)=>{ onAddWidget(category.id, newWidget); setShowForm(false); }}
defaultCategoryId={category.id}
/>
</div>
);
};

export default Category;

