import React, { useState } from 'react';
import './ExportButton.css';

const ExportButton = ({ onExport, dataLength, filename }) => {
  const [showMenu, setShowMenu] = useState(false);

  const handleExport = (format) => {
    onExport(format);
    setShowMenu(false);
  };

  return (
    <div className="export-container">
      <button 
        className="export-btn"
        onClick={() => setShowMenu(!showMenu)}
        disabled={dataLength === 0}
        title="Export data"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
        </svg>
        Export
        <svg className="dropdown-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      
      {showMenu && (
        <div className="export-menu">
          <button 
            className="export-menu-item"
            onClick={() => handleExport('csv')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <polyline points="14,2 14,8 20,8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10,9 9,9 8,9" />
            </svg>
            Export as CSV
          </button>
        </div>
      )}
      
      {showMenu && (
        <div 
          className="export-overlay" 
          onClick={() => setShowMenu(false)}
        />
      )}
    </div>
  );
};

export default ExportButton;
