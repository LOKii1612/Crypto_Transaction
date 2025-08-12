import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'
import { useContext } from 'react'
import { TransactionContext } from '../context/TransactionContext'

export const Navbar = () => {
  const { connectWallet, connectAccount } = useContext(TransactionContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar-advanced-glass">
      <div className="navbar-advanced-container">
        <span className="navbar-advanced-logo standout-logo">
        EasyCrypto
          <span className="logo-sparkle" aria-hidden="true"></span>
        </span>
        <nav className={`navbar-advanced-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to={'/about'} className={({ isActive }) => isActive ? 'active-advanced-link' : ''} onClick={closeMenu}>About</NavLink>
          <NavLink to={'/transactions'} className={({ isActive }) => isActive ? 'active-advanced-link' : ''} onClick={closeMenu}>Transactions</NavLink>
          <NavLink to={'/verification'} className={({ isActive }) => isActive ? 'active-advanced-link' : ''} onClick={closeMenu}>Verification</NavLink>
        </nav>
        {!connectAccount && (
          <button
            onClick={connectWallet}
            className="navbar-advanced-wallet-btn"
          >
            Connect Wallet
          </button>
        )}
        <button className={`navbar-advanced-hamburger ${menuOpen ? 'open' : ''}`} onClick={handleMenuToggle} aria-label="Toggle menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}
