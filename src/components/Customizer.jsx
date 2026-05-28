import React from 'react';
import { ArrowUp, ArrowDown, Eye, EyeOff, Palette, Type, Layout, Sliders } from 'lucide-react';

const PRESET_COLORS = [
  { name: 'Navy Blue', value: '#1e3a8a' },
  { name: 'Slate Grey', value: '#475569' },
  { name: 'Teal', value: '#0f766e' },
  { name: 'Forest Green', value: '#065f46' },
  { name: 'Wine Red', value: '#991b1b' },
  { name: 'Deep Black', value: '#111827' }
];

const FONTS_HEADING = [
  { name: 'Montserrat', value: 'Montserrat' },
  { name: 'Playfair Display', value: 'Playfair Display' },
  { name: 'Lora', value: 'Lora' },
  { name: 'Inter', value: 'Inter' },
  { name: 'Roboto', value: 'Roboto' }
];

const FONTS_BODY = [
  { name: 'Inter', value: 'Inter' },
  { name: 'Open Sans', value: 'Open Sans' },
  { name: 'Roboto', value: 'Roboto' },
  { name: 'Lora', value: 'Lora' }
];

export default function Customizer({ design, onUpdateDesign }) {
  const { 
    template, 
    themeColor, 
    fontHeading, 
    fontBody, 
    fontSize, 
    margins, 
    sectionSpacing, 
    sectionsVisibility, 
    sectionsOrder 
  } = design;

  const handleChange = (key, value) => {
    onUpdateDesign({
      ...design,
      [key]: value
    });
  };

  const handleToggleVisibility = (sectionKey) => {
    const updatedVisibility = {
      ...sectionsVisibility,
      [sectionKey]: !sectionsVisibility[sectionKey]
    };
    handleChange('sectionsVisibility', updatedVisibility);
  };

  const handleMoveSection = (index, direction) => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === sectionsOrder.length - 1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const newOrder = [...sectionsOrder];
    
    // Swap
    const temp = newOrder[index];
    newOrder[index] = newOrder[targetIndex];
    newOrder[targetIndex] = temp;

    handleChange('sectionsOrder', newOrder);
  };

  const formatSectionLabel = (key) => {
    if (key === 'customSections') return 'Custom Section';
    return key.charAt(0).toUpperCase() + key.slice(1);
  };

  return (
    <div className="customizer-panel">
      {/* 1. Template Chooser */}
      <div className="customizer-section">
        <h3 className="customizer-title">
          <Layout size={16} className="accordion-icon" style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Select Template
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          {[
            { id: 'modern', label: 'Modern Column' },
            { id: 'classic', label: 'Classic Corporate' },
            { id: 'minimal', label: 'Minimalist Clean' },
            { id: 'executive', label: 'Executive Banner' }
          ].map((t) => (
            <button
              key={t.id}
              className={`btn ${template === t.id ? 'btn-primary' : ''}`}
              onClick={() => handleChange('template', t.id)}
              style={{ justifyContent: 'center' }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Color Accent Picker */}
      <div className="customizer-section">
        <h3 className="customizer-title">
          <Palette size={16} className="accordion-icon" style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Theme Color
        </h3>
        <div className="color-grid">
          {PRESET_COLORS.map((c) => (
            <div
              key={c.value}
              className={`color-swatch ${themeColor === c.value ? 'active' : ''}`}
              style={{ backgroundColor: c.value }}
              onClick={() => handleChange('themeColor', c.value)}
              title={c.name}
            />
          ))}
          <div className="color-swatch-picker" title="Custom color picker">
            <input 
              type="color" 
              value={themeColor} 
              onChange={(e) => handleChange('themeColor', e.target.value)} 
            />
          </div>
        </div>
      </div>

      {/* 3. Typography Selection */}
      <div className="customizer-section">
        <h3 className="customizer-title">
          <Type size={16} className="accordion-icon" style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Typography
        </h3>
        <div className="form-group">
          <label className="form-label">Heading Font</label>
          <select 
            className="form-control" 
            value={fontHeading} 
            onChange={(e) => handleChange('fontHeading', e.target.value)}
          >
            {FONTS_HEADING.map(f => (
              <option key={f.value} value={f.value}>{f.name}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Body Font</label>
          <select 
            className="form-control" 
            value={fontBody} 
            onChange={(e) => handleChange('fontBody', e.target.value)}
          >
            {FONTS_BODY.map(f => (
              <option key={f.value} value={f.value}>{f.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* 4. Page Spacing & Sizing Sliders */}
      <div className="customizer-section">
        <h3 className="customizer-title">
          <Sliders size={16} className="accordion-icon" style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Layout Tuning
        </h3>
        <div className="form-group">
          <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Page Margins</span>
            <span>{margins}mm</span>
          </label>
          <input 
            type="range" 
            min="10" 
            max="30" 
            className="form-control" 
            value={margins} 
            onChange={(e) => handleChange('margins', parseInt(e.target.value))} 
            style={{ padding: 0, height: '8px', cursor: 'pointer' }}
          />
        </div>
        <div className="form-group">
          <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Section Spacing</span>
            <span>{sectionSpacing}px</span>
          </label>
          <input 
            type="range" 
            min="8" 
            max="28" 
            className="form-control" 
            value={sectionSpacing} 
            onChange={(e) => handleChange('sectionSpacing', parseInt(e.target.value))} 
            style={{ padding: 0, height: '8px', cursor: 'pointer' }}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Text Scale</label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {['small', 'medium', 'large'].map((sz) => (
              <button
                key={sz}
                className={`btn ${fontSize === sz ? 'btn-primary' : ''}`}
                onClick={() => handleChange('fontSize', sz)}
                style={{ flex: 1, textTransform: 'capitalize', justifyContent: 'center' }}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Section Order and Visibility */}
      <div className="customizer-section">
        <h3 className="customizer-title">Arrange & Toggle Sections</h3>
        <div className="order-list">
          {sectionsOrder.map((sectionKey, index) => {
            const isVisible = sectionsVisibility[sectionKey] !== false;
            return (
              <div key={sectionKey} className="order-item">
                <div className={`order-item-left ${!isVisible ? 'disabled' : ''}`}>
                  <span>{formatSectionLabel(sectionKey)}</span>
                </div>
                <div className="order-item-actions">
                  <button 
                    className="btn-ctrl"
                    onClick={() => handleToggleVisibility(sectionKey)}
                    title={isVisible ? 'Hide Section' : 'Show Section'}
                  >
                    {isVisible ? <Eye size={16} /> : <EyeOff size={16} style={{ color: 'var(--ui-danger)' }} />}
                  </button>
                  <button 
                    className="btn-ctrl"
                    onClick={() => handleMoveSection(index, 'up')}
                    disabled={index === 0}
                    title="Move Up"
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button 
                    className="btn-ctrl"
                    onClick={() => handleMoveSection(index, 'down')}
                    disabled={index === sectionsOrder.length - 1}
                    title="Move Down"
                  >
                    <ArrowDown size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
