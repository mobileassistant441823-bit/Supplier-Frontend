import React from 'react';
import { Navbar, Container, Nav, NavDropdown, Image } from 'react-bootstrap';
import { FaUserCircle } from 'react-icons/fa';

const Header = ({ supplierName = "Supplier", avatarUrl }) => {
  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <Navbar bg="light" expand="md" sticky="top" className="shadow px-1">
      <Container fluid>
        <Navbar.Brand href="/dashboard" className="d-flex align-items-center gap-4">
          <img
            src="/Assets/Dlogo.png"
            alt="Company Logo"
            height="30"
            className="d-inline-block"
          />
          {/* <span className="fw-semibold text-dark">Supplier Portal</span> */}
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <Nav.Link href="/dashboard" className="text-dark">Dashboard</Nav.Link>
            <Nav.Link href="/orders" className="text-dark">Orders</Nav.Link>
            <Nav.Link href="/products" className="text-dark">Products</Nav.Link>
            <Nav.Link href="/support" className="text-dark">Support</Nav.Link>
          </Nav>

          {/* Optional: Add Search or Notification here */}

          <Nav>
            <NavDropdown
              title={
                <span className="d-flex align-items-center gap-2">
                  {avatarUrl ? (
                    <Image
                      src={avatarUrl}
                      roundedCircle
                      height="30"
                      width="30"
                      alt="Avatar"
                    />
                  ) : (
                    <div
                      className="rounded-circle bg-secondary text-white d-flex justify-content-center align-items-center"
                      style={{ width: '32px', height: '32px', fontSize: '0.9rem' }}
                    >
                      {getInitials(supplierName)}
                    </div>
                  )}
                  <span className="fw-medium">{supplierName}</span>
                </span>
              }
              id="supplier-nav-dropdown"
              align="end"
            >
              <NavDropdown.Item href="/profile">Profile</NavDropdown.Item>
              <NavDropdown.Item href="/settings">Settings</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="/logout">Logout</NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
