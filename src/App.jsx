import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import EditorPanel from './components/EditorPanel';
import Customizer from './components/Customizer';
import PreviewPanel from './components/PreviewPanel';
import { sampleData } from './utils/sampleData';
import { FileEdit, Palette as PaletteIcon } from 'lucide-react';

const EMPTY_DATA = {
  personal: {
    name: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
    photo: "",
    summary: ""
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  languages: [],
  certifications: [],
  customSections: [],
  design: {
    template: "modern",
    themeColor: "#1e3a8a",
    fontHeading: "Montserrat",
    fontBody: "Inter",
    fontSize: "medium",
    margins: 20,
    sectionSpacing: 18,
    showPhoto: true,
    sectionsVisibility: {
      experience: true,
      education: true,
      projects: true,
      skills: true,
      languages: true,
      certifications: true,
      customSections: true
    },
    sectionsOrder: ["experience", "projects", "education", "skills", "certifications", "languages", "customSections"]
  }
};

export default function App() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('antigravity_cv_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure default structures exist (fallback merge)
        return {
          ...EMPTY_DATA,
          ...parsed,
          personal: { ...EMPTY_DATA.personal, ...parsed.personal },
          design: { ...EMPTY_DATA.design, ...parsed.design }
        };
      } catch (e) {
        console.error("Failed to load CV data from localStorage:", e);
      }
    }
    return sampleData; // Load pre-filled sample on first load
  });

  const [activeTab, setActiveTab] = useState('content'); // 'content' or 'design'

  // Auto-save to LocalStorage
  useEffect(() => {
    localStorage.setItem('antigravity_cv_data', JSON.stringify(data));
  }, [data]);

  // Load Sample
  const handleLoadSample = () => {
    if (window.confirm("This will replace all your current CV data. Continue?")) {
      setData(sampleData);
    }
  };

  // Clear data
  const handleClearData = () => {
    if (window.confirm("Are you sure you want to clear all your resume information?")) {
      setData(EMPTY_DATA);
    }
  };

  // Export JSON
  const handleExportJSON = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(data, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    const fileName = `${data.personal.name ? data.personal.name.toLowerCase().replace(/\s+/g, '_') : 'resume'}_cv.json`;
    downloadAnchor.setAttribute('download', fileName);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import JSON
  const handleImportJSON = (importedData) => {
    // Validating dynamic fields just in case
    const merged = {
      ...EMPTY_DATA,
      ...importedData,
      personal: { ...EMPTY_DATA.personal, ...importedData.personal },
      design: { ...EMPTY_DATA.design, ...importedData.design }
    };
    setData(merged);
    alert("CV Data imported successfully!");
  };

  // Generic data updates
  const handleDataChange = (updatedData) => {
    setData(updatedData);
  };

  // Customizer direct updates
  const handleUpdateDesign = (updatedDesign) => {
    setData({
      ...data,
      design: updatedDesign
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Header 
        onLoadSample={handleLoadSample}
        onClearData={handleClearData}
        onExportJSON={handleExportJSON}
        onImportJSON={handleImportJSON}
      />

      <main className="app-workspace">
        {/* Left column: Editor Sidebar */}
        <section className="editor-sidebar no-print">
          <div className="sidebar-tabs">
            <button 
              className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`}
              onClick={() => setActiveTab('content')}
            >
              <FileEdit />
              <span>Content Editor</span>
            </button>
            <button 
              className={`tab-btn ${activeTab === 'design' ? 'active' : ''}`}
              onClick={() => setActiveTab('design')}
            >
              <PaletteIcon />
              <span>Design & Style</span>
            </button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
            {activeTab === 'content' ? (
              <EditorPanel data={data} onChangeData={handleDataChange} />
            ) : (
              <div className="tab-content">
                <Customizer design={data.design} onUpdateDesign={handleUpdateDesign} />
              </div>
            )}
          </div>
        </section>

        {/* Right column: Preview Area */}
        <section className="preview-pane">
          <PreviewPanel data={data} />
        </section>
      </main>
    </div>
  );
}
