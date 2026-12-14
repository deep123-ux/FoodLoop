
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import {
  Leaf,
  ArrowLeft,
  Utensils,
  Clock,
  MapPin,
  Package,
  Snowflake,
  ShieldCheck,
  HeartHandshake,
  CheckCircle2
} from 'lucide-react';

function CreateDonation() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    foodName: '',
    category: 'cooked',
    quantity: '',
    unit: 'meals',
    preparedAt: '',
    storageCondition: 'room_temperature',
    allergens: '',
    allergenStatus: 'unknown',
    pickupDeadline: '',
    description: '',
    location: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.preparedAt || !formData.pickupDeadline) {
      setError('Please provide both preparation time and pickup deadline.');
      return;
    }

    const preparedDate = new Date(formData.preparedAt);
    const deadlineDate = new Date(formData.pickupDeadline);

    if (Number.isNaN(preparedDate.getTime()) || Number.isNaN(deadlineDate.getTime())) {
      setError('Please enter valid dates and times.');
      return;
    }

    if (preparedDate > new Date()) {
      setError('Preparation time cannot be in the future.');
      return;
    }

    if (deadlineDate <= new Date()) {
      setError('Pickup deadline must be in the future.');
      return;
    }

    if (deadlineDate <= preparedDate) {
      setError('Pickup deadline must be after the preparation time.');
      return;
    }

    setLoading(true);

    try {
      const data = {
        ...formData,
        quantity: Number(formData.quantity),
        preparedAt: preparedDate.toISOString(),
        pickupDeadline: deadlineDate.toISOString(),
        allergens: formData.allergens
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean)
      };

      await API.post('/donations', data);

      setSuccess('Food donation created successfully!');

      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message || 'Could not create donation. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="donation-page">

      {/* TOP NAVIGATION */}
      <nav className="donation-navbar">
        <Link to="/" className="donation-brand">
          <Leaf size={27} />
          <span>FoodLoop</span>
        </Link>

        <Link to="/dashboard" className="donation-back-link">
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>
      </nav>

      {/* PAGE INTRODUCTION */}
      <section className="donation-hero">
        <div className="donation-hero-content">
          <span className="donation-eyebrow">
            <HeartHandshake size={16} />
            MAKE EVERY MEAL COUNT
          </span>

          <h1>
            Share food.
            <br />
            <span>Spread kindness.</span>
          </h1>

          <p>
            Your surplus food could become someone's next meal.
            Add your donation details and let FoodLoop connect
            you with people who need it.
          </p>

          <div className="donation-hero-note">
            <CheckCircle2 size={19} />
            <span>Every contribution creates a meaningful impact.</span>
          </div>
        </div>
      </section>

      {/* MAIN FORM AREA */}
      <main className="donation-main">

        <div className="donation-heading">
          <div>
            <span className="donation-section-label">DONATION DETAILS</span>
            <h2>Post a food donation</h2>
            <p>Fill in the details below to share your surplus food.</p>
          </div>

          <div className="donation-step-indicator">
            <Package size={19} />
            <span>Food donation form</span>
          </div>
        </div>

        <div className="donation-layout">

          {/* FORM */}
          <form className="donation-form" onSubmit={handleSubmit}>

            {/* SECTION 1 */}
            <section className="donation-form-section">
              <div className="donation-section-heading">
                <span className="donation-icon">
                  <Utensils size={21} />
                </span>

                <div>
                  <h3>Food Information</h3>
                  <p>Tell us what food you are donating.</p>
                </div>
              </div>

              <div className="donation-fields-grid">

                <div className="donation-field full-width">
                  <label htmlFor="foodName">Food name *</label>
                  <input
                    id="foodName"
                    name="foodName"
                    placeholder="e.g. Vegetable rice, chapati, bread"
                    value={formData.foodName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="donation-field">
                  <label htmlFor="category">Food category *</label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="cooked">Cooked food</option>
                    <option value="raw">Raw food</option>
                    <option value="packaged">Packaged food</option>
                    <option value="bakery">Bakery items</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="donation-field">
                  <label>Quantity *</label>

                  <div className="donation-quantity-group">
                    <input
                      name="quantity"
                      type="number"
                      min="1"
                      placeholder="Enter quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      required
                    />

                    <select
                      name="unit"
                      value={formData.unit}
                      onChange={handleChange}
                      aria-label="Quantity unit"
                    >
                      <option value="meals">Meals</option>
                      <option value="kg">Kg</option>
                      <option value="litres">Litres</option>
                      <option value="packets">Packets</option>
                    </select>
                  </div>
                </div>

              </div>
            </section>

            {/* SECTION 2 */}
            <section className="donation-form-section">
              <div className="donation-section-heading">
                <span className="donation-icon">
                  <Clock size={21} />
                </span>

                <div>
                  <h3>Preparation & Storage</h3>
                  <p>Help recipients understand how the food was handled.</p>
                </div>
              </div>

              <div className="donation-fields-grid">

                <div className="donation-field">
                  <label htmlFor="preparedAt">Prepared date & time *</label>
                  <input
                    id="preparedAt"
                    name="preparedAt"
                    type="datetime-local"
                    value={formData.preparedAt}
                    onChange={handleChange}
                    max={new Date().toISOString().slice(0, 16)}
                    required
                  />
                </div>

                <div className="donation-field">
                  <label htmlFor="storageCondition">Storage condition *</label>
                  <select
                    id="storageCondition"
                    name="storageCondition"
                    value={formData.storageCondition}
                    onChange={handleChange}
                    required
                  >
                    <option value="room_temperature">Room temperature</option>
                    <option value="refrigerated">Refrigerated</option>
                    <option value="frozen">Frozen</option>
                    <option value="other">Other</option>
                  </select>
                </div>

              </div>
            </section>

            {/* SECTION 3 */}
            <section className="donation-form-section">
              <div className="donation-section-heading">
                <span className="donation-icon">
                  <ShieldCheck size={21} />
                </span>

                <div>
                  <h3>Allergen Information</h3>
                  <p>Provide known allergen details transparently.</p>
                </div>
              </div>

              <div className="donation-fields-grid">

                <div className="donation-field">
                  <label htmlFor="allergenStatus">Allergen status *</label>
                  <select
                    id="allergenStatus"
                    name="allergenStatus"
                    value={formData.allergenStatus}
                    onChange={handleChange}
                    required
                  >
                    <option value="unknown">Information unknown</option>
                    <option value="none">No known allergens</option>
                    <option value="contains">Contains allergens</option>
                  </select>
                </div>

                <div className="donation-field">
                  <label htmlFor="allergens">Allergens</label>
                  <input
                    id="allergens"
                    name="allergens"
                    placeholder="e.g. Milk, peanuts, wheat"
                    value={formData.allergens}
                    onChange={handleChange}
                  />
                  <small>Separate multiple allergens using commas.</small>
                </div>

              </div>

              <div className="donation-safety-note">
                <ShieldCheck size={20} />
                <p>
                  Please provide accurate food and allergen information.
                  FoodLoop does not certify food as safe for consumption.
                </p>
              </div>
            </section>

            {/* SECTION 4 */}
            <section className="donation-form-section">
              <div className="donation-section-heading">
                <span className="donation-icon">
                  <MapPin size={21} />
                </span>

                <div>
                  <h3>Pickup Information</h3>
                  <p>Let NGOs know where and when to collect the food.</p>
                </div>
              </div>

              <div className="donation-fields-grid">

                <div className="donation-field full-width">
                  <label htmlFor="location">Pickup location *</label>
                  <input
                    id="location"
                    name="location"
                    placeholder="Enter complete pickup address"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="donation-field full-width">
                  <label htmlFor="pickupDeadline">Pickup deadline *</label>
                  <input
                    id="pickupDeadline"
                    name="pickupDeadline"
                    type="datetime-local"
                    value={formData.pickupDeadline}
                    onChange={handleChange}
                    min={new Date().toISOString().slice(0, 16)}
                    required
                  />
                  <small>Food must be collected before this deadline.</small>
                </div>

                <div className="donation-field full-width">
                  <label htmlFor="description">Additional information</label>
                  <textarea
                    id="description"
                    name="description"
                    placeholder="Add any useful details about the food, packaging or pickup instructions..."
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                  />
                </div>

              </div>
            </section>

            {/* API FEEDBACK */}
            {error && (
              <div className="donation-error">
                {error}
              </div>
            )}

            {success && (
              <div className="donation-success">
                <CheckCircle2 size={19} />
                {success}
              </div>
            )}

            {/* SUBMIT */}
            <div className="donation-submit-area">
              <p>
                By submitting, you confirm that the information provided
                is accurate to the best of your knowledge.
              </p>

              <button
                type="submit"
                className="donation-submit-button"
                disabled={loading}
              >
                {loading ? 'Publishing donation...' : 'Publish Food Donation'}
                {!loading && <HeartHandshake size={19} />}
              </button>
            </div>

          </form>

          {/* RIGHT INFORMATION PANEL */}
          <aside className="donation-sidebar">

            <div className="donation-photo-card">
              <div className="donation-photo-overlay">
                <span>FOODLOOP COMMUNITY</span>
                <h3>
                  Good food deserves
                  <br />
                  a second chance.
                </h3>
              </div>
            </div>

            <div className="donation-tip-card">
              <span className="donation-tip-icon">
                <ShieldCheck size={23} />
              </span>

              <h3>Before you donate</h3>

              <ul>
                <li>Provide the correct preparation time.</li>
                <li>Describe the actual storage conditions.</li>
                <li>Disclose known allergens clearly.</li>
                <li>Set a realistic pickup deadline.</li>
                <li>Ensure the pickup location is accurate.</li>
              </ul>
            </div>

            <div className="donation-impact-card">
              <Leaf size={25} />
              <h3>Your food can make a difference.</h3>
              <p>
                A small donation from you can help someone
                enjoy a much-needed meal.
              </p>
            </div>

          </aside>

        </div>
      </main>

      <footer className="donation-footer">
        <Leaf size={17} />
        <span>FoodLoop — Rescue food. Restore hope. Build community.</span>
      </footer>

    </div>
  );
}

export default CreateDonation;
