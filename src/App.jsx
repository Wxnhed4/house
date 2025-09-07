// App.jsx
import { useState } from 'react';
import Card from './components/card.jsx';
import './App.css'; 

function App() {
  const [metaphors, setMetaphors] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [meaning, setMeaning] = useState('');

  const handleSubmit = () => {
    if (!title.trim()) return;
    const newMetaphor = {
      title,
      meaning: meaning.trim() || 'No description provided.',
    };
    setMetaphors((prev) => [...prev, newMetaphor]);
    setTitle('');
    setMeaning('');
    setIsFormOpen(false);
  };

  const handleCancel = () => {
    setTitle('');
    setMeaning('');
    setIsFormOpen(false);
  };

  return (
  <>
    
    <div className="card-container">
      {metaphors.map((m, i) => (
        <Card key={i} title={m.title} meaning={m.meaning} />
      ))}
    </div>

    
    {!isFormOpen && (
      <button className="fab" onClick={() => setIsFormOpen(true)}>
        +
      </button>
    )}


    {isFormOpen && (
      <div className="form-overlay">
        <div className="metaphor-form">
          <h2>Add a Metaphor</h2>

          <input
            type="text"
            placeholder="Enter title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="form-input"
          />

          <textarea
            placeholder="Enter meaning..."
            value={meaning}
            onChange={(e) => setMeaning(e.target.value)}
            className="form-textarea"
          />

          <div className="form-actions">
            <button className="btn cancel" onClick={handleCancel}>
              Cancel
            </button>
            <button className="btn add" onClick={handleSubmit}>
              Add
            </button>
          </div>
        </div>
      </div>
    )}
  </>
);
}

export default App;