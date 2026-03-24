import '../styles/OpportunityCard.css';

function OpportunityCard({ opportunity, onApplyClick }) {
  return (
    <div className="opportunity-card">
      <div className="card-content">
        <h3 className="card-title">{opportunity.title}</h3>
        <p className="card-category">
          <strong>Category:</strong> {opportunity.category}
        </p>
      </div>
      <button className="apply-btn" onClick={onApplyClick}>
        Apply
      </button>
    </div>
  );
}

export default OpportunityCard;
