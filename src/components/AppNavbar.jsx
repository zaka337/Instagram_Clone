import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { FaHome, FaSearch, FaUserCircle } from 'react-icons/fa';

const AppNavbar = () => {
  return (
    <Navbar bg="light" expand="lg" fixed="bottom" className="d-lg-none">
      <Container className="justify-content-around">
        <Nav className="w-100 d-flex justify-content-around">
          <LinkContainer to="/">
            <Nav.Link>
              <FaHome size={24} />
            </Nav.Link>
          </LinkContainer>
          <LinkContainer to="/discover">
            <Nav.Link>
              <FaSearch size={24} />
            </Nav.Link>
          </LinkContainer>
          <LinkContainer to="/profile">
            <Nav.Link>
              <FaUserCircle size={24} />
            </Nav.Link>
          </LinkContainer>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;