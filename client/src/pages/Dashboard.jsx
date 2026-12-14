
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Leaf, LogOut, Heart, PlusCircle, Package,
  Search, ClipboardList, Truck, ShieldCheck,
  ArrowUpRight, Sparkles
} from 'lucide-react';
import AuthContext from '../context/AuthContext';

function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const roleContent = {
    donor: {
      label: 'FOOD DONOR',
      title: 'Share food. Create hope.',
      description: 'Your surplus food can become someone else’s much-needed meal. Manage your contributions and make every donation count.',
      icon: Heart,
      cards: [
        { title: 'Create a donation', description: 'Share surplus food with nearby communities.', icon: PlusCircle, path: '/create-donation', action: 'Create donation' },
        { title: 'My donations', description: 'Track the food contributions you have posted.', icon: Package, path: '/my-donations', action: 'View donations' }
      ]
    },
    ngo: {
      label: 'NGO PARTNER',
      title: 'Rescue more. Reach more.',
      description: 'Discover available food, claim contributions and coordinate the journey from donation to delivery.',
      icon: Heart,
      cards: [
        { title: 'Available donations', description: 'Explore food shared by donors.', icon: Search, path: '/available-donations', action: 'Explore food' },
        { title: 'My claims', description: 'Follow your claimed donations and delivery progress.', icon: ClipboardList, path: '/my-claims', action: 'View claims' }
      ]
    },
    volunteer: {
      label: 'VOLUNTEER',
      title: 'Be the link that delivers hope.',
      description: 'Every pickup and every delivery brings rescued food closer to someone who needs it.',
      icon: Truck,
      cards: [
        { title: 'My assignments', description: 'View your delivery tasks and update their progress.', icon: Truck, path: '/volunteer-assignments', action: 'View assignments' }
      ]
    },
    admin: {
      label: 'PLATFORM ADMIN',
      title: 'Together, we make an impact.',
      description: 'Keep an eye on FoodLoop activity and monitor the platform’s food rescue statistics.',
      icon: ShieldCheck,
      cards: [
        { title: 'Admin overview', description: 'Monitor platform statistics and activity.', icon: ShieldCheck, path: '/admin-dashboard', action: 'Open overview' }
      ]
    }
  };

  const content = roleContent[user?.role];

  return (
    <div className="fl-dashboard">
      <header className="fl-dashboard-nav">
        <div className="fl-dashboard-brand">
          <span className="fl-brand-icon"><Leaf size={21} /></span>
          <span>FoodLoop</span>
        </div>
        <div className="fl-dashboard-nav-right">
          <span className="fl-user-greeting">Welcome, {user?.name || 'User'}</span>
          <button className="fl-logout-btn" onClick={handleLogout}>
            <LogOut size={17} /> Logout
          </button>
        </div>
      </header>

      <main className="fl-dashboard-main">
        {content ? (
          <>
            <section className="fl-dashboard-hero">
              <div className="fl-dashboard-hero-content">
                <span className="fl-eyebrow"><Sparkles size={15} /> {content.label}</span>
                <h1>{content.title}</h1>
                <p>{content.description}</p>
                <div className="fl-dashboard-welcome">
                  <span className="fl-avatar">{user?.name?.charAt(0)?.toUpperCase() || 'U'}</span>
                  <div>
                    <strong>{user?.name || 'FoodLoop member'}</strong>
                    <span>{content.label}</span>
                  </div>
                </div>
              </div>
              <div className="fl-dashboard-hero-art">
                <div className="fl-dashboard-art-circle"><content.icon size={76} /></div>
                <span className="fl-art-leaf leaf-a"><Leaf size={30} /></span>
                <span className="fl-art-leaf leaf-b"><Heart size={25} /></span>
                <span className="fl-art-caption">Small actions. Big impact.</span>
              </div>
            </section>

            <section className="fl-dashboard-actions">
              <div className="fl-dashboard-section-title">
                <div>
                  <span className="fl-section-kicker">YOUR WORKSPACE</span>
                  <h2>What would you like to do?</h2>
                  <p>Choose an action to continue.</p>
                </div>
              </div>
              <div className="fl-dashboard-card-grid">
                {content.cards.map(card => {
                  const Icon = card.icon;
                  return (
                    <button
                      className="fl-dashboard-action-card"
                      key={card.path}
                      onClick={() => navigate(card.path)}
                    >
                      <span className="fl-dashboard-action-icon"><Icon size={27} /></span>
                      <h3>{card.title}</h3>
                      <p>{card.description}</p>
                      <span className="fl-dashboard-card-link">{card.action}<ArrowUpRight size={17} /></span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="fl-dashboard-impact">
              <div className="fl-impact-icon"><Heart size={23} /></div>
              <div>
                <strong>Every contribution matters.</strong>
                <p>FoodLoop brings donors, NGOs and volunteers together to reduce food waste and support communities.</p>
              </div>
            </section>
          </>
        ) : (
          <section className="fl-dashboard-unknown">
            <ShieldCheck size={38} />
            <h2>Welcome to FoodLoop</h2>
            <p>Your account role is not recognized. Please contact the platform administrator.</p>
            <button className="fl-logout-btn" onClick={handleLogout}><LogOut size={17} /> Logout</button>
          </section>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
