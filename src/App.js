import { useState } from 'react';
import './App.css';
import { Route, Routes, Navigate} from 'react-router-dom';
import ArtistView from './component/ArtistView';
import AdminView from './component/AdminView';
import Nav from './component/Nav';

function App() {
  const [applications, setApplications] = useState([]);

  const opportunities = [
    { id: 1, title: "Music Festival 2026", category: "Singer" },
    { id: 2, title: "Art Exhibition", category: "Painter" },
  ];
 
  const handleApply= (Name, opportunityId) =>{
    const opportunity = opportunities.find(opp => opp.id === opportunityId);
    const newApplicant ={
      id: Date.now(),
      artistName: Name,
      opportunityTitle: opportunity.title,
      category: opportunity.category,
    };
    setApplications([...applications, newApplicant])
    alert(`Application submitted successfully by ${Name}`);
  }

  return (
    <div className="App">
      <Nav />
      <Routes>
        <Route path="/" element={<Navigate to ='/artist' />} />
        <Route path="/artist"  element={<ArtistView opportunities={opportunities} onApply={handleApply} />} />
        <Route path="/admin" element={<AdminView applications={applications} />} />
      </Routes>
      
    </div>
  );
}

export default App;
