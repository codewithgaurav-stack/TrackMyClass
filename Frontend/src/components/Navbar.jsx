import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, LogOut, ChevronDown } from 'lucide-react';
import logo from '../assets/logo.png';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand">
          <img
            src={logo}
            alt="TrackMyClass Logo"
            style={{ width: '32px', height: '32px', borderRadius: '8px', objectFit: 'cover' }}
          />
          <span>TrackMyClass</span>
        </div>

        {user && (
          <div className="profile-menu">
            <button
              type="button"
              className="profile-trigger"
              onClick={() => setOpen((prev) => !prev)}
            >
              <div className="avatar">
                <User size={16} />
              </div>
              <span className="profile-name">{user.name}</span>
              <ChevronDown size={16} />
            </button>

            {open && (
              <div className="profile-dropdown">
                <div className="profile-info">
                  <p className="profile-fullname">{user.name}</p>
                  <p className="profile-email">{user.email}</p>
                </div>
                <button
                  type="button"
                  className="dropdown-logout"
                  onClick={logout}
                >
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;