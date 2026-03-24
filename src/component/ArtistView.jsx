import { useState } from 'react';
import OpportunityCard from './OpportunityCard';
import '../styles/ArtistView.css';

function ArtistView({ opportunities, onApply }) {
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [artistName, setArtistName] = useState('');
  const [selectedOpportunityId, setSelectedOpportunityId] = useState(null);

  const handleApplyClick = (opportunityId) => {
    setSelectedOpportunityId(opportunityId);
    setShowApplyModal(true);
  };

  const handleSubmitApplication = (e) => {
    e.preventDefault();
    if (artistName.trim()) {
      onApply(artistName, selectedOpportunityId);
      setArtistName('');
      setShowApplyModal(false);
    } else {
      alert('Please enter your name');
    }
  };

  return (
    <div className="artist-view">
      <h2>Available Opportunities</h2>
      <div className="opportunities-grid">
        {opportunities.map(opportunity => (
          <OpportunityCard
            key={opportunity.id}
            opportunity={opportunity}
            onApplyClick={() => handleApplyClick(opportunity.id)}
          />
        ))}
      </div>

      {showApplyModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Apply for Opportunity</h3>
            <form onSubmit={handleSubmitApplication}>
              <label htmlFor="artistName">Enter your name:</label>
              <input
                type="text"
                id="artistName"
                value={artistName}
                onChange={(e) => setArtistName(e.target.value)}
                placeholder="Your name"
                autoFocus
              />
              <div className="modal-buttons">
                <button type="submit" className="btn-submit">
                  Submit
                </button>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => {
                    setShowApplyModal(false);
                    setArtistName('');
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ArtistView;
