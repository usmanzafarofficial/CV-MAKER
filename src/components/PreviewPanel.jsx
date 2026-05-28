import React, { useState } from 'react';
import Templates from './Templates';
import { ZoomIn, ZoomOut } from 'lucide-react';

export default function PreviewPanel({ data }) {
  const [zoom, setZoom] = useState(0.85); // Default zoom level to fit screen

  const { design } = data;
  
  // Base font size converter
  const getFontSizeValue = (size) => {
    switch (size) {
      case 'small': return '12px';
      case 'large': return '16px';
      case 'medium':
      default:
        return '14px';
    }
  };

  const dynamicStyles = {
    '--cv-theme-color': design.themeColor,
    '--cv-font-heading': `'${design.fontHeading}', sans-serif`,
    '--cv-font-body': `'${design.fontBody}', sans-serif`,
    '--cv-margin': `${design.margins}mm`,
    '--cv-section-spacing': `${design.sectionSpacing}px`,
    '--cv-font-size-base': getFontSizeValue(design.fontSize),
    transform: `scale(${zoom})`,
  };

  return (
    <div className="preview-pane">
      <div className="preview-toolbar no-print">
        <span className="toolbar-info">Live A4 Print Preview</span>
        
        <div className="toolbar-controls">
          <div className="zoom-control">
            <ZoomOut size={14} onClick={() => setZoom(Math.max(0.5, zoom - 0.05))} style={{ cursor: 'pointer' }} />
            <input 
              type="range" 
              min="0.5" 
              max="1.5" 
              step="0.05"
              className="zoom-slider" 
              value={zoom} 
              onChange={(e) => setZoom(parseFloat(e.target.value))} 
            />
            <ZoomIn size={14} onClick={() => setZoom(Math.min(1.5, zoom + 0.05))} style={{ cursor: 'pointer' }} />
            <span style={{ minWidth: '35px', textAlign: 'right' }}>{Math.round(zoom * 100)}%</span>
          </div>
        </div>
      </div>

      <div className="preview-viewport">
        {/* The actual A4 page container */}
        <div 
          className="cv-page-container" 
          id="cv-print-area"
          style={dynamicStyles}
        >
          <Templates data={data} />
        </div>
      </div>
    </div>
  );
}
