import { useState } from 'react';
import '../styles/AdminView.css';

function AdminView({ applications }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Singer', 'Painter'];

  const filteredApplications = selectedCategory ==='all' ? applications : applications.filter(app => app.category === selectedCategory);

  return (
    <div className="admin-view">
      <h2>Applications List</h2>

      <div className="filter-section">
        <label htmlFor="categoryfilter"> Filter by Category: </label>
        <select
          id="category-filter"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="filter-select"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat === 'all' ? 'All Categories' : cat}
            </option>
          ))}

        </select>
      </div>

      {filteredApplications.length === 0 ? (
        <p className="no-applications">
          {applications.length === 0
            ? 'No applications yet. Visit Artist View to apply!'
            : 'No applications found for the selected category.'}
        </p>
      ) : (
        <table className="applications-table">
          <thead>
            <tr>
              <th>Artist Name</th>
              <th>Opportunity Title</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            {filteredApplications.map(app => (
              <tr key={app.id}>
                <td>{app.artistName}</td>
                <td>{app.opportunityTitle}</td>
                <td>{app.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminView;
