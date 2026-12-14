
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, Leaf, MapPin, Package, UserRound,
  Truck, CheckCircle2, Clock3
} from 'lucide-react';
import API from '../services/api';

function VolunteerAssignments() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState('');

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const response = await API.get('/donations/my-assignments');
        setAssignments(response.data.donations || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load assignments.');
      } finally {
        setLoading(false);
      }
    };
    fetchAssignments();
  }, []);

  const updateStatus = async (donationId, newStatus) => {
    setUpdatingId(donationId);
    try {
      await API.patch(`/donations/${donationId}/status`, { status: newStatus });
      setAssignments(previous =>
        previous.map(donation =>
          donation._id === donationId
            ? { ...donation, status: newStatus }
            : donation
        )
      );
      window.alert(`Donation status updated to ${newStatus.replaceAll('_', ' ')}.`);
    } catch (err) {
      window.alert(err.response?.data?.message || 'Failed to update status.');
    } finally {
      setUpdatingId('');
    }
  };

  const formatStatus = status => status?.replaceAll('_', ' ').replace(/\b\w/g, c => c.toUpperCase());

  return (
    <div className="fl-page">
      <nav className="fl-navbar">
        <Link to="/dashboard" className="fl-brand">
          <span className="fl-brand-icon"><Leaf size={21} /></span>
          FoodLoop
        </Link>
        <Link to="/dashboard" className="fl-back-link"><ArrowLeft size={17} /> Dashboard</Link>
      </nav>

      <main className="fl-main">
        <section className="fl-hero fl-compact-hero">
          <span className="fl-eyebrow"><Truck size={15} /> VOLUNTEER WORKSPACE</span>
          <h1>Every delivery <span>makes a difference.</span></h1>
          <p>Your efforts connect rescued food with the people who need it most.</p>
          <div className="fl-hero-stats">
            <div><strong>{assignments.length}</strong><span>Your assignments</span></div>
            <div><strong>{assignments.filter(a => a.status === 'delivered').length}</strong><span>Delivered</span></div>
          </div>
        </section>

        <section className="fl-panel">
          <div className="fl-section-heading">
            <div><span className="fl-section-kicker">DELIVERY MANAGEMENT</span><h2>My assignments</h2><p>Update each donation as you complete its delivery.</p></div>
            {!loading && !error && <span className="fl-count">{assignments.length} assignments</span>}
          </div>

          {loading ? (
            <div className="fl-state"><div className="fl-spinner" /><h3>Loading assignments...</h3></div>
          ) : error ? (
            <div className="fl-state fl-error"><h3>Unable to load assignments</h3><p>{error}</p></div>
          ) : assignments.length === 0 ? (
            <div className="fl-state">
              <div className="fl-empty-icon"><Truck size={32} /></div>
              <h3>No assignments yet</h3>
              <p>When an NGO assigns a food delivery to you, it will appear here.</p>
            </div>
          ) : (
            <div className="fl-list">
              {assignments.map(donation => (
                <article className="fl-assignment-card" key={donation._id}>
                  <div className="fl-claim-header">
                    <div className="fl-food-icon"><Truck size={23} /></div>
                    <div className="fl-claim-title">
                      <span className="fl-food-category">DELIVERY TASK</span>
                      <h3>{donation.foodName}</h3>
                    </div>
                    <span className={`fl-status fl-status-${donation.status}`}>{formatStatus(donation.status)}</span>
                  </div>

                  <div className="fl-claim-details">
                    <div className="fl-detail-row"><Package size={17} /><span>Quantity: <strong>{donation.quantity} {donation.unit}</strong></span></div>
                    <div className="fl-detail-row"><MapPin size={17} /><span>Pickup location: <strong>{donation.location || 'Not specified'}</strong></span></div>
                    <div className="fl-detail-row"><UserRound size={17} /><span>Donor: <strong>{donation.donor?.name || 'Not available'}</strong></span></div>
                    <div className="fl-detail-row"><UserRound size={17} /><span>NGO: <strong>{donation.claimedBy?.name || 'Not available'}</strong></span></div>
                  </div>

                  <div className="fl-assignment-action">
                    {donation.status === 'assigned' && (
                      <button className="fl-primary-btn" disabled={updatingId === donation._id} onClick={() => updateStatus(donation._id, 'picked_up')}>
                        <Package size={17} /> {updatingId === donation._id ? 'Updating...' : 'Mark as Picked Up'}
                      </button>
                    )}
                    {donation.status === 'picked_up' && (
                      <button className="fl-primary-btn" disabled={updatingId === donation._id} onClick={() => updateStatus(donation._id, 'delivered')}>
                        <CheckCircle2 size={17} /> {updatingId === donation._id ? 'Updating...' : 'Mark as Delivered'}
                      </button>
                    )}
                    {donation.status === 'delivered' && (
                      <div className="fl-completed-message"><CheckCircle2 size={18} /> Delivery completed. Thank you!</div>
                    )}
                    {!['assigned', 'picked_up', 'delivered'].includes(donation.status) && (
                      <div className="fl-notice"><Clock3 size={16} /> Current status: {formatStatus(donation.status)}</div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default VolunteerAssignments;
