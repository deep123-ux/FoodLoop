
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import {
  Leaf,
  ArrowRight,
  UserRound,
  HandHeart,
  Truck,
  Building2,
  Mail,
  LockKeyhole,
  CheckCircle2
} from 'lucide-react';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('donor');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await API.post('/auth/register', {
        name,
        email,
        password,
        role
      });

      setSuccess('Account created successfully! Redirecting to login...');

      setTimeout(() => {
        navigate('/login');
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message || 'Registration failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    {
      value: 'donor',
      title: 'Food Donor',
      description: 'Share surplus food',
      icon: <HandHeart size={23} />
    },
    {
      value: 'ngo',
      title: 'NGO',
      description: 'Rescue and distribute',
      icon: <Building2 size={23} />
    },
    {
      value: 'volunteer',
      title: 'Volunteer',
      description: 'Deliver food to people',
      icon: <Truck size={23} />
    }
  ];

  return (
    <div className="auth-page register-page">

      {/* LEFT VISUAL SECTION */}
      <section className="auth-visual register-visual">

        <Link to="/" className="auth-brand">
          <Leaf size={30} />
          <span>FoodLoop</span>
        </Link>

        <div className="auth-visual-content">
          <span className="auth-eyebrow">BE PART OF SOMETHING GOOD</span>

          <h1>
            One community.
            <br />
            Countless meals.
            <br />
            Endless impact.
          </h1>

          <p>
            Join a community that believes good food belongs on
            someone's plate, not in a landfill. Every contribution
            makes a difference.
          </p>

          <div className="register-impact">
            <div>
              <HandHeart size={21} />
              <span>Rescue surplus food</span>
            </div>

            <div>
              <Truck size={21} />
              <span>Connect with volunteers</span>
            </div>

            <div>
              <Leaf size={21} />
              <span>Reduce food waste</span>
            </div>
          </div>
        </div>

        <div className="auth-visual-footer">
          Rescue food. Restore hope. Build community.
        </div>

      </section>

      {/* RIGHT REGISTRATION SECTION */}
      <section className="auth-form-side register-form-side">

        <div className="auth-form-content register-form-content">

          <div className="auth-mobile-brand">
            <Leaf size={25} />
            FoodLoop
          </div>

          <span className="auth-eyebrow">CREATE YOUR ACCOUNT</span>

          <h2>Join FoodLoop!</h2>

          <p className="auth-subtitle">
            Start making a difference with every meal.
          </p>

          <form onSubmit={handleSubmit}>

            <label htmlFor="register-name">Full name</label>

            <div className="register-input-wrapper">
              <UserRound size={19} />
              <input
                id="register-name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <label htmlFor="register-email">Email address</label>

            <div className="register-input-wrapper">
              <Mail size={19} />
              <input
                id="register-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label htmlFor="register-password">Password</label>

            <div className="register-input-wrapper">
              <LockKeyhole size={19} />
              <input
                id="register-password"
                type="password"
                placeholder="Minimum 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                required
              />
            </div>

            <div className="register-role-heading">
              <label>Choose your role</label>
              <span>Select how you want to contribute</span>
            </div>

            <div className="register-role-grid">

              {roles.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`register-role-card ${
                    role === item.value ? 'selected' : ''
                  }`}
                  onClick={() => setRole(item.value)}
                >
                  <span className="register-role-icon">
                    {item.icon}
                  </span>

                  <strong>{item.title}</strong>

                  <small>{item.description}</small>

                  {role === item.value && (
                    <CheckCircle2
                      className="register-role-check"
                      size={17}
                    />
                  )}
                </button>
              ))}

            </div>

            {error && (
              <p className="auth-error register-message">
                {error}
              </p>
            )}

            {success && (
              <p className="register-success">
                <CheckCircle2 size={17} />
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="register-submit"
            >
              {loading ? 'Creating account...' : 'Create my account'}

              {!loading && <ArrowRight size={19} />}
            </button>

          </form>

          <p className="auth-switch">
            Already part of FoodLoop?{' '}
            <Link to="/login">Sign in</Link>
          </p>

          <div className="auth-bottom-note">
            Together, we can make every meal count.
          </div>

        </div>

      </section>

    </div>
  );
}

export default Register;
