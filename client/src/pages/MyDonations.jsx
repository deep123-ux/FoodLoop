
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Package,
  Clock3,
  Utensils,
  Plus,
  Heart,
  Leaf
} from 'lucide-react';
import API from '../services/api';

function MyDonations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const response = await API.get('/donations/my-donations');
        setDonations(response.data.donations || []);
      } catch (err) {
        setError(
          err.response?.data?.message || 'Failed to load donations.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDonations();
  }, []);

  const formatStatus = (status) => {
    return status
      ?.replaceAll('_', ' ')
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  const formatDate = (date) => {
    if (!date) return 'Not specified';

    return new Date(date).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  return (
    <div className="my-donations-page">
      <div className="my-donations-background">
        <div className="my-donations-glow glow-one"></div>
        <div className="my-donations-glow glow-two"></div>
      </div>

      <nav className="my-donations-navbar">
        <Link to="/dashboard" className="my-donations-brand">
          <span className="my-donations-brand-icon">
            <Leaf size={22} />
          </span>
          <span>FoodLoop</span>
        </Link>

        <Link to="/dashboard" className="my-donations-back">
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>
      </nav>

      <main className="my-donations-main">
        <section className="my-donations-heading">
          <span className="my-donations-eyebrow">
            <Heart size={15} />
            YOUR KINDNESS MATTERS
          </span>

          <h1>My Donations</h1>
          <p>
            Every meal you share is a step towards a world with less food
            waste and more full plates.
          </p>

          <Link to="/create-donation" className="my-donations-create-btn">
            <Plus size={19} />
            Create Donation
          </Link>
        </section>

        <section className="my-donations-content">
          <div className="my-donations-content-heading">
            <div>
              <h2>Your food contributions</h2>
              <p>Keep track of the food you've shared with your community.</p>
            </div>

            {!loading && !error && (
              <span className="my-donations-count">
                {donations.length} {donations.length === 1 ? 'Donation' : 'Donations'}
              </span>
            )}
          </div>

          {loading ? (
            <div className="my-donations-message">
              <div className="my-donations-spinner"></div>
              <h3>Loading your donations...</h3>
              <p>Just a moment while we gather your contributions.</p>
            </div>
          ) : error ? (
            <div className="my-donations-message my-donations-error">
              <Package size={35} />
              <h3>Couldn't load your donations</h3>
              <p>{error}</p>
            </div>
          ) : donations.length === 0 ? (
            <div className="my-donations-message my-donations-empty">
              <div className="my-donations-empty-icon">
                <Utensils size={35} />
              </div>
              <h3>Your donation journey starts here</h3>
              <p>
                You haven't posted any donations yet. Share surplus food
                and help someone in your community today.
              </p>
              <Link to="/create-donation" className="my-donations-create-btn">
                <Plus size={18} />
                Share Your First Donation
              </Link>
            </div>
          ) : (
            <div className="my-donations-grid">
              {donations.map((donation) => (
                <article className="my-donation-card" key={donation._id}>
                  <div className="my-donation-card-top">
                    <div className="my-donation-food-icon">
                      <Utensils size={23} />
                    </div>

                    <span
                      className={`my-donation-status status-${donation.status}`}
                    >
                      {formatStatus(donation.status)}
                    </span>
                  </div>

                  <div className="my-donation-card-body">
                    <span className="my-donation-category">
                      {donation.category || 'Food donation'}
                    </span>

                    <h3>{donation.foodName}</h3>

                    <div className="my-donation-detail">
                      <Package size={17} />
                      <span>
                        Quantity: <strong>{donation.quantity} {donation.unit}</strong>
                      </span>
                    </div>

                    <div className="my-donation-detail">
                      <MapPin size={17} />
                      <span>{donation.location || 'Location not specified'}</span>
                    </div>

                    <div className="my-donation-detail">
                      <Clock3 size={17} />
                      <span>
                        Pickup deadline: <strong>{formatDate(donation.pickupDeadline)}</strong>
                      </span>
                    </div>
                  </div>

                  <div className="my-donation-card-footer">
                    <span>Thank you for making a difference!</span>
                    <Heart size={17} />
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

export default MyDonations;

