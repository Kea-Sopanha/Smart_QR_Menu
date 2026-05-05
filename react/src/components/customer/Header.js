import React from 'react';

function Header({ tableNumber }) {
  return (
    <header
      className="bg-primary text-white p-4 mb-4"
      style={{
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      }}
    >
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h1 className="h2 mb-0">POKOLANE MENU</h1>
          </div>
          {tableNumber && (
            <div className="col-md-6 text-end">
              <p className="mb-0">Table: <strong>{tableNumber}</strong></p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
