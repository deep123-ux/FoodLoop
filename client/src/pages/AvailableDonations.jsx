
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, Search, MapPin, Package, Clock3,
  Utensils, Leaf, Heart, SlidersHorizontal
} from 'lucide-react';
import API from '../services/api';

function AvailableDonations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [claimingId, setClaimingId] = useState('');

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const response = await API.get('/donations/available');
        setDonations(response.data.donations || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load donations.');
      } finally {
        setLoading(false);
      }
    };
    fetchDonations();
  }, []);

  const categories = ['all', ...new Set(donations.map(d => d.category).filter(Boolean))];

  const filteredDonations = useMemo(() => {
    return donations.filter(donation => {
      const matchesSearch =
        donation.foodName?.toLowerCase().includes(search.toLowerCase()) ||
        donation.location?.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === 'all' || donation.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [donations, search, category]);

  const handleClaim = async (donationId) => {
    setClaimingId(donationId);
    try {
      await API.patch(`/donations/${donationId}/claim`);
      setDonations(previous => previous.filter(d => d._id !== donationId));
      window.alert('Donation claimed successfully!');
    } catch (err) {
      window.alert(err.response?.data?.message || 'Could not claim donation.');
    } finally {
      setClaimingId('');
    }
  };

  const formatDate = date => {
    if (!date) return 'Not specified';
    return new Date(date).toLocaleString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: 'numeric', minute: '2-digit'
    });
  };

  return (
    <div className="fl-page fl-available-page">
      <nav className="fl-navbar">
        <Link to="/dashboard" className="fl-brand">
          <span className="fl-brand-icon"><Leaf size={21} /></span>
          FoodLoop
        </Link>
        <Link to="/dashboard" className="fl-back-link">
          <ArrowLeft size={17} /> Dashboard
        </Link>
      </nav>

      <main className="fl-main">
        <section className="fl-hero">
          <span className="fl-eyebrow"><Heart size={15} /> FOOD RESCUE NETWORK</span>
          <h1>Good food deserves <span>another chance.</span></h1>
          <p>Discover surplus food shared by generous donors and help deliver it to people who need it.</p>
          <div className="fl-hero-stats">
            <div><strong>{donations.length}</strong><span>Available donations</span></div>
            <div><strong>One mission</strong><span>Zero food waste</span></div>
          </div>
        </section>

        <section className="fl-panel">
          <div className="fl-section-heading">
            <div>
              <span className="fl-section-kicker">DISCOVER FOOD</span>
              <h2>Available donations</h2>
              <p>Find food donations in your community.</p>
            </div>
            <span className="fl-count">{filteredDonations.length} available</span>
          </div>

          <div className="fl-filter-bar">
            <div className="fl-search-box">
              <Search size={19} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search food or location..."
              />
            </div>
            <div className="fl-category-filter">
              <SlidersHorizontal size={17} />
              <select value={category} onChange={e => setCategory(e.target.value)}>
                {categories.map(item => (
                  <option key={item} value={item}>
                    {item === 'all' ? 'All categories' : item.replaceAll('_', ' ')}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <div className="fl-state">
              <div className="fl-spinner" />
              <h3>Finding available food...</h3>
              <p>Loading donations from your community.</p>
            </div>
          ) : error ? (
            <div className="fl-state fl-error">
              <Package size={35} />
              <h3>Unable to load donations</h3>
              <p>{error}</p>
            </div>
          ) : filteredDonations.length === 0 ? (
            <div className="fl-state">
              <div className="fl-empty-icon"><Utensils size={32} /></div>
              <h3>{donations.length === 0 ? 'No donations available right now' : 'No matching donations found'}</h3>
              <p>{donations.length === 0 ? 'Please check again later. New food contributions may arrive soon.' : 'Try another search term or category.'}</p>
              {(search || category !== 'all') && (
                <button className="fl-secondary-btn" onClick={() => { setSearch(''); setCategory('all'); }}>
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="fl-card-grid">
              {filteredDonations.map(donation => (
                <article className="fl-food-card" key={donation._id}>
                  <div className="fl-food-card-top">
                    <div className="fl-food-icon"><Utensils size={24} /></div>
                    <span className="fl-status fl-status-available">Available</span>
                  </div>
                  <span className="fl-food-category">{donation.category || 'Food donation'}</span>
                  <h3>{donation.foodName}</h3>
                  <div className="fl-detail-row">
                    <Package size={17} />
                    <span>Quantity: <strong>{donation.quantity} {donation.unit}</strong></span>
                  </div>
                  <div className="fl-detail-row">
                    <MapPin size={17} />
                    <span>{donation.location || 'Location not specified'}</span>
                  </div>
                  <div className="fl-detail-row">
                    <Clock3 size={17} />
                    <span>Pickup by: <strong>{formatDate(donation.pickupDeadline)}</strong></span>
                  </div>
                  <div className="fl-safety-box">
                    <strong>Food information</strong>
                    <p>Storage: {donation.storageCondition?.replaceAll('_', ' ') || 'Not specified'}</p>
                    <p>Allergen status: {donation.allergenStatus || 'Unknown'}</p>
                    {Array.isArray(donation.allergens) && donation.allergens.length > 0 && (
                      <p>Allergens: {donation.allergens.join(', ')}</p>
                    )}
                  </div>
                  <button
                    className="fl-primary-btn fl-full-btn"
                    disabled={claimingId === donation._id}
                    onClick={() => handleClaim(donation._id)}
                  >
                    {claimingId === donation._id ? 'Claiming...' : 'Claim this donation'}
                    <Heart size={17} />
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default AvailableDonations;

