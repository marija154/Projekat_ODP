
import React from 'react';
import LogoutButton from './LogoutButton';

const Navbar: React.FC = () => {
  return (
    <nav>
      {/* Ostali navigacioni linkovi */}
      <LogoutButton />
    </nav>
  );
};

export default Navbar;
