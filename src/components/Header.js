import React from 'react';

const Header = React.memo(({ theme, toggleTheme }) => (
  <header className="header">
    <h2>Advanced Task Manager</h2>
    <button className="btn secondary" onClick={toggleTheme}>
      {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
    </button>
  </header>
));

export default Header;
