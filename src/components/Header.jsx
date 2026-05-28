import React, { useRef } from 'react';
import { FileText, Printer, RefreshCw, Trash2, Download, Upload } from 'lucide-react';

export default function Header({ onLoadSample, onClearData, onExportJSON, onImportJSON }) {
  const fileInputRef = useRef(null);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsedData = JSON.parse(event.target.result);
        onImportJSON(parsedData);
        // Clear input value so same file can be uploaded again
        e.target.value = '';
      } catch (err) {
        alert("Invalid file format. Please upload a valid CV JSON file.");
      }
    };
    reader.readAsText(file);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="app-header no-print">
      <div className="brand">
        <div className="logo-icon">
          <FileText size={22} />
        </div>
        <div>
          <h1>Antigravity CV Builder</h1>
        </div>
      </div>
      
      <div className="header-actions">
        <button className="btn" onClick={onLoadSample} title="Load professional template data">
          <RefreshCw size={16} />
          <span>Load Sample</span>
        </button>

        <button className="btn btn-danger" onClick={onClearData} title="Clear all sections">
          <Trash2 size={16} />
          <span>Clear</span>
        </button>

        <button className="btn" onClick={handleImportClick} title="Upload your saved .json resume data">
          <Upload size={16} />
          <span>Import JSON</span>
        </button>
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept=".json" 
          className="file-input" 
        />

        <button className="btn" onClick={onExportJSON} title="Download your resume data as .json for editing later">
          <Download size={16} />
          <span>Export JSON</span>
        </button>

        <button className="btn btn-primary" onClick={handlePrint} title="Save resume as PDF / Print">
          <Printer size={16} />
          <span>Download PDF</span>
        </button>
      </div>
    </header>
  );
}
