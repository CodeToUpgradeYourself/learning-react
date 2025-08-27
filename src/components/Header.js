import { useState } from 'react';
import { Link } from 'react-router-dom';
import useOnlineStatus from '../utils/useOnlineStatus';

const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [btnName, setBtnName] = useState('Login');
  const toggle = () => {
    const status = !isLoggedIn;
    setIsLoggedIn(status);
    const name = status ? 'Logout' : 'Login';
    setBtnName(name);
  };
  const onlineStatus = useOnlineStatus();
  return (
    <header>
      <div className="logo">Learning</div>
      <nav className="navbar-container">
        <ul className="navbar">
          <li>
            <Link to="#">Online Status:{onlineStatus ? '🟢' : '🔴'}</Link>
          </li>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About Us</Link>
          </li>
          <li>
            <Link to="/contact">Contact Us</Link>
          </li>
        </ul>
        <button className="btn-login" onClick={toggle}>
          {btnName}
        </button>
      </nav>
    </header>
  );
};

export default Header;
