import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Html5QrcodeScanner } from 'html5-qrcode';
import Header from '../../components/customer/Header';
import '../../styles/index.css';

function QREntryPage() {
  const navigate = useNavigate();
  const [tableNumber, setTableNumber] = useState('');
  const [error, setError] = useState('');
  const [scanning, setScanning] = useState(false);
  const scannerRef = useRef(null);

  useEffect(() => {
    if (scanning && scannerRef.current && !scannerRef.current.querySelector('video')) {
      const scanner = new Html5QrcodeScanner(
        'qr-reader',
        { fps: 10, qrbox: { width: 250, height: 250 } },
        false
      );

      scanner.render(
        (decodedText) => {
          const decoded = decodedText.trim();

          const navigateToMenu = (table) => {
            if (table) {
              navigate(`/menu?table=${table}`);
            }
          };

          try {
            const qrData = JSON.parse(decoded);
            if (qrData.url) {
              const url = new URL(qrData.url);
              navigateToMenu(url.searchParams.get('table'));
              return;
            }
            if (qrData.table_id) {
              navigateToMenu(qrData.table_id);
              return;
            }
          } catch {
            // ignore JSON parse errors
          }

          if (decoded.startsWith('http://') || decoded.startsWith('https://')) {
            try {
              const url = new URL(decoded);
              navigateToMenu(url.searchParams.get('table'));
              return;
            } catch {
              window.location.href = decoded;
              return;
            }
          }

          navigateToMenu(decoded);
        },
        (error) => {
          console.error('QR scan error:', error);
        }
      );
    }
  }, [scanning, navigate]);

  const handleManualEntry = (e) => {
    e.preventDefault();
    if (!tableNumber.trim()) {
      setError('Please enter a table number');
      return;
    }
    navigate(`/menu?table=${tableNumber}`);
  };

  const handleScanClick = () => {
    setScanning(!scanning);
    setError('');
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <div className="container py-5 flex-grow-1">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card">
              <div className="card-body p-5 text-center">
                <h2 className="mb-4">Welcome to POKOLANE</h2>
                <p className="text-muted mb-4">Scan QR code or enter table number</p>

                {/* Scan QR Code Section */}
                <div className="mb-4">
                  <button
                    className={`btn ${scanning ? 'btn-danger' : 'btn-primary'} w-100 mb-3`}
                    onClick={handleScanClick}
                  >
                    {scanning ? 'Stop Scanner' : 'Scan QR Code'}
                  </button>

                  {scanning && (
                    <div
                      id="qr-reader"
                      ref={scannerRef}
                      style={{ width: '100%', marginBottom: '1rem' }}
                    ></div>
                  )}
                </div>

                {/* Divider */}
                <div className="mb-4">
                  <p className="text-muted">OR</p>
                </div>

                {/* Manual Entry Section */}
                <form onSubmit={handleManualEntry}>
                  <div className="mb-3">
                    <label htmlFor="tableNumber" className="form-label">
                      Enter Table Number
                    </label>
                    <input
                      type="text"
                      id="tableNumber"
                      className="form-control form-control-lg"
                      placeholder="e.g., T1, T2..."
                      value={tableNumber}
                      onChange={(e) => {
                        setTableNumber(e.target.value);
                        setError('');
                      }}
                    />
                  </div>

                  {error && <div className="alert alert-danger mb-3">{error}</div>}

                  <button type="submit" className="btn btn-primary w-100 btn-lg">
                    Continue to Menu
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QREntryPage;
