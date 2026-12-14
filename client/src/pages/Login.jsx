
import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import API from '../services/api';
import { Leaf, ArrowRight } from 'lucide-react';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await API.post('/auth/login', {
        email,
        password
      });

      login(response.data.user, response.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(
        err.response?.data?.message || 'Login failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-visual">
        <div className="auth-brand">
          <Leaf size={30} />
          <span>FoodLoop</span>
        </div>

        <div className="auth-visual-content">
          <span className="auth-eyebrow">FOOD WITH A PURPOSE</span>
          <h1>Small actions.<br />Big impact.</h1>
          <p>
            Every meal rescued is a step towards a world
            with less waste and more hope.
          </p>
        </div>

        <div className="auth-visual-footer">
          Rescue food. Restore hope. Build community.
        </div>
      </section>

      <section className="auth-form-side">
        <div className="auth-form-content">
          <div className="auth-mobile-brand">
            <Leaf size={25} /> FoodLoop
          </div>

          <span className="auth-eyebrow">WELCOME BACK</span>
          <h2>Good to see you again!</h2>
          <p className="auth-subtitle">
            Sign in to continue making a difference.
          </p>

          <form onSubmit={handleSubmit}>
            <label>Email address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <p className="auth-error">{error}</p>}

            <button type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in to FoodLoop'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="auth-switch">
            New to FoodLoop? <Link to="/register">Create an account</Link>
          </p>

          <div className="auth-bottom-note">
            Together, we can make every meal count.
          </div>
        </div>
      </section>
    </div>
  );
}

export default Login;
