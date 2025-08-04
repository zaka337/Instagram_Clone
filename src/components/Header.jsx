import React from 'react';
import { Navbar, Container, Button } from 'react-bootstrap';
import { FaRegHeart, FaHome, FaUserCircle, FaSearch } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Header = ({ user, logout }) => {
  return (
    <Navbar bg="white" variant="light" className="border-bottom sticky-top d-none d-lg-block">
      <Container className="d-flex align-items-center justify-content-between">
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4">
          Happymedia
        </Navbar.Brand>
        <div className="d-flex align-items-center">
          <Button as={Link} to="/" variant="link" className="navbar-icon-button p-0 me-3">
            <FaHome />
          </Button>
          <Button as={Link} to="/discover" variant="link" className="navbar-icon-button p-0 me-3">
            <FaSearch />
          </Button>
          <Button as={Link} to="/profile" variant="link" className="navbar-icon-button p-0 me-3">
            <FaUserCircle />
          </Button>
          <Button variant="link" className="navbar-icon-button p-0">
            <FaRegHeart />
          </Button>
        </div>
      </Container>
    </Navbar>
  );
};

export default Header;