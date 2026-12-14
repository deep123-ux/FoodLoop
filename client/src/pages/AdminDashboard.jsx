
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, Leaf, LayoutDashboard, Package,
  TrendingUp, Activity, ShieldCheck, RefreshCw
} from 'lucide-react';
import API from '../services/api';

function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await API.get('/donations/admin/stats');
      setStats(response.data.stats || {});
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load statistics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const numericStats = Object.entries(stats).filter(
    ([, value]) => typeof value === 'number'
  );

  const formatLabel = key =>
    key.replace(/([A-Z])/g, ' $1')
      .replace(/^./, letter => letter.toUpperCase());

  const icons = [Package, TrendingUp, Activity, ShieldCheck];

  return (
    <div className="fl-page fl-admin-page">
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
        <section className="fl-admin-welcome">
          <div>
            <span className="fl-eyebrow"><ShieldCheck size={15} /> ADMIN CONTROL CENTER</span>
            <h1>Platform <span>overview.</span></h1>
            <p>Monitor FoodLoop's activity and see the impact of food rescue across the platform.</p>
          </div>
          <button className="fl-refresh-btn" onClick={fetchStats} disabled={loading}>
            <RefreshCw size={17} className={loading ? 'fl-refreshing' : ''} />
            Refresh statistics
          </button>
        </section>

        {loading ? (
          <section className="fl-panel">
            <div className="fl-state"><div className="fl-spinner" /><h3>Loading platform statistics...</h3></div>
          </section>
        ) : error ? (
          <section className="fl-panel">
            <div className="fl-state fl-error">
              <h3>Statistics unavailable</h3>
              <p>{error}</p>
              <button className="fl-primary-btn" onClick={fetchStats}>Try again</button>
            </div>
          </section>
        ) : numericStats.length === 0 ? (
          <section className="fl-panel">
            <div className="fl-state">
              <div className="fl-empty-icon"><LayoutDashboard size={32} /></div>
              <h3>No statistics available</h3>
              <p>The backend has not returned any numeric statistics yet.</p>
            </div>
          </section>
        ) : (
          <>
            <section className="fl-admin-summary">
              <div className="fl-admin-summary-icon"><Activity size={24} /></div>
              <div>
                <span>LIVE PLATFORM OVERVIEW</span>
                <h2>Your platform at a glance</h2>
                <p>Statistics retrieved from your FoodLoop backend.</p>
              </div>
            </section>

            <section className="fl-admin-stat-grid">
              {numericStats.map(([key, value], index) => {
                const Icon = icons[index % icons.length];
                return (
                  <article className="fl-admin-stat-card" key={key}>
                    <div className={`fl-admin-stat-icon fl-stat-icon-${index % 4}`}>
                      <Icon size={23} />
                    </div>
                    <span>{formatLabel(key)}</span>
                    <strong>{value.toLocaleString('en-IN')}</strong>
                    <small>Platform statistic</small>
                  </article>
                );
              })}
            </section>

            <section className="fl-panel fl-admin-info">
              <div className="fl-section-heading">
                <div>
                  <span className="fl-section-kicker">ADMINISTRATION</span>
                  <h2>Platform management</h2>
                  <p>Quick access to your existing admin overview.</p>
                </div>
              </div>
              <div className="fl-admin-note">
                <ShieldCheck size={23} />
                <div>
                  <strong>FoodLoop administration</strong>
                  <p>These statistics are read from the existing admin API. User management and detailed donation moderation can be added when their backend endpoints are implemented.</p>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;

