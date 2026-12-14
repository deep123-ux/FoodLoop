
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, Leaf, MapPin, Package, UserRound,
  Truck, CheckCircle2, Clock3
} from 'lucide-react';
import API from '../services/api';

function MyClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchClaims = async () => {
      try {
        const response = await API.get('/donations/my-claims');
        setClaims(response.data.claims || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load claims.');
      } finally {
        setLoading(false);
      }
    };
    fetchClaims();
  }, []);

  const steps = ['claimed', 'assigned', 'picked_up', 'delivered'];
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
          <span className="fl-eyebrow">YOUR FOOD RESCUE JOURNEY</span>
          <h1>My <span>claimed donations.</span></h1>
          <p>Follow the journey of the food you've rescued, from claim to delivery.</p>
        </section>

        <section className="fl-panel">
          <div className="fl-section-heading">
            <div><span className="fl-section-kicker">NGO WORKSPACE</span><h2>Claimed donations</h2><p>Track your food collection and delivery progress.</p></div>
            {!loading && !error && <span className="fl-count">{claims.length} claims</span>}
          </div>

          {loading ? (
            <div className="fl-state"><div className="fl-spinner" /><h3>Loading your claims...</h3></div>
          ) : error ? (
            <div className="fl-state fl-error"><h3>Unable to load claims</h3><p>{error}</p></div>
          ) : claims.length === 0 ? (
            <div className="fl-state">
              <div className="fl-empty-icon"><Package size={32} /></div>
              <h3>No claimed donations yet</h3>
              <p>Explore available food donations and claim one to get started.</p>
              <Link to="/available-donations" className="fl-primary-btn">Explore donations</Link>
            </div>
          ) : (
            <div className="fl-list">
              {claims.map(donation => {
                const currentStep = steps.indexOf(donation.status);
                return (
                  <article className="fl-claim-card" key={donation._id}>
                    <div className="fl-claim-header">
                      <div className="fl-food-icon"><Package size={23} /></div>
                      <div className="fl-claim-title">
                        <span className="fl-food-category">FOOD DONATION</span>
                        <h3>{donation.foodName}</h3>
                      </div>
                      <span className={`fl-status fl-status-${donation.status}`}>
                        {formatStatus(donation.status)}
                      </span>
                    </div>

                    <div className="fl-claim-details">
                      <div className="fl-detail-row"><Package size={17} /><span>Quantity: <strong>{donation.quantity} {donation.unit}</strong></span></div>
                      <div className="fl-detail-row"><MapPin size={17} /><span>{donation.location || 'Location not specified'}</span></div>
                      <div className="fl-detail-row"><UserRound size={17} /><span>Donor: <strong>{donation.donor?.name || 'Not available'}</strong></span></div>
                      <div className="fl-detail-row"><Truck size={17} /><span>Volunteer: <strong>{donation.volunteer?.name || 'Not assigned'}</strong></span></div>
                    </div>

                    {donation.status === 'cancelled' || donation.status === 'expired' ? (
                      <div className="fl-notice">{formatStatus(donation.status)} – this donation is no longer active.</div>
                    ) : (
                      <div className="fl-progress-area">
                        <h4>Donation journey</h4>
                        <div className="fl-progress-track">
                          {steps.map((step, index) => (
                            <div className={`fl-progress-step ${currentStep >= index ? 'is-complete' : ''}`} key={step}>
                              <span className="fl-progress-dot">{currentStep >= index ? <CheckCircle2 size={17} /> : index + 1}</span>
                              <span>{formatStatus(step)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default MyClaims;
