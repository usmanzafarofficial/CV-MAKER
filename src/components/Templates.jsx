import React from 'react';

// SVG Icons defined inline for clean, high-resolution vector PDF printing
const SVG_ICONS = {
  email: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
  phone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  location: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
  website: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>,
  linkedin: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>,
  github: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
};

export default function Templates({ data }) {
  const { personal, experience, education, skills, projects, languages, certifications, customSections, design } = data;
  const { template, sectionsVisibility, sectionsOrder } = design;

  // Render individual sections
  const renderExperience = () => {
    if (!experience || experience.length === 0) return null;
    return (
      <div className="cv-section" key="experience">
        <h2 className="cv-section-title">Work Experience</h2>
        {experience.map((item) => (
          <div key={item.id} className="cv-item">
            <div className="cv-item-header">
              <span className="cv-item-title">{item.title}</span>
              <span className="cv-item-date">{item.start} — {item.current ? 'Present' : item.end}</span>
            </div>
            <div className="cv-item-meta">
              <span>{item.company}</span>
              <span>{item.location}</span>
            </div>
            {item.description && (
              <p className="cv-item-description">{item.description}</p>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderEducation = () => {
    if (!education || education.length === 0) return null;
    return (
      <div className="cv-section" key="education">
        <h2 className="cv-section-title">Education</h2>
        {education.map((item) => (
          <div key={item.id} className="cv-item">
            <div className="cv-item-header">
              <span className="cv-item-title">{item.degree}</span>
              <span className="cv-item-date">{item.date}</span>
            </div>
            <div className="cv-item-meta">
              <span>{item.school}</span>
              <span>{item.location}</span>
            </div>
            {item.description && (
              <p className="cv-item-description" style={{ fontSize: '0.95em', color: '#475569' }}>{item.description}</p>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderProjects = () => {
    if (!projects || projects.length === 0) return null;
    return (
      <div className="cv-section" key="projects">
        <h2 className="cv-section-title">Projects</h2>
        {projects.map((item) => (
          <div key={item.id} className="cv-item">
            <div className="cv-item-header">
              <span className="cv-item-title">{item.title}</span>
              {item.link && <span className="cv-item-date" style={{ fontSize: '0.85em', color: 'var(--cv-theme-color)', textDecoration: 'none' }}>{item.link}</span>}
            </div>
            {item.technologies && (
              <div style={{ fontSize: '0.85em', fontWeight: '600', color: '#64748b', marginBottom: '4px' }}>
                Technologies: {item.technologies}
              </div>
            )}
            {item.description && (
              <p className="cv-item-description">{item.description}</p>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderSkills = () => {
    if (!skills || skills.length === 0) return null;
    return (
      <div className="cv-section" key="skills">
        <h2 className="cv-section-title">Skills</h2>
        <div className={template === 'classic' ? 'classic-split-skills' : ''}>
          {skills.map((item) => (
            <div key={item.id} style={{ marginBottom: '8px' }}>
              <strong style={{ fontSize: '0.9em', display: 'block', color: '#0f172a' }}>{item.category}:</strong>
              <span style={{ fontSize: '0.9em', color: '#475569' }}>{item.list}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderLanguages = () => {
    if (!languages || languages.length === 0) return null;
    return (
      <div className="cv-section" key="languages">
        <h2 className="cv-section-title">Languages</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {languages.map((item) => (
            <div key={item.id} style={{ fontSize: '0.9em' }}>
              <strong>{item.name}</strong>: <span style={{ color: '#64748b' }}>{item.proficiency}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderCertifications = () => {
    if (!certifications || certifications.length === 0) return null;
    return (
      <div className="cv-section" key="certifications">
        <h2 className="cv-section-title">Certifications</h2>
        {certifications.map((item) => (
          <div key={item.id} style={{ marginBottom: '8px', fontSize: '0.9em' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '600' }}>
              <span>{item.title}</span>
              <span style={{ color: '#64748b', fontWeight: 'normal' }}>{item.date}</span>
            </div>
            <div style={{ color: '#475569', fontSize: '0.95em' }}>{item.issuer}</div>
          </div>
        ))}
      </div>
    );
  };

  const renderCustomSections = () => {
    if (!customSections || customSections.length === 0) return null;
    return (
      <div className="cv-section" key="customSections">
        {customSections.map((sect) => (
          <div key={sect.id} style={{ marginBottom: '15px' }}>
            <h2 className="cv-section-title">{sect.heading || 'Custom Section'}</h2>
            <p className="cv-item-description">{sect.items}</p>
          </div>
        ))}
      </div>
    );
  };

  const renderSectionByKey = (key) => {
    if (sectionsVisibility[key] === false) return null;
    switch (key) {
      case 'experience': return renderExperience();
      case 'education': return renderEducation();
      case 'projects': return renderProjects();
      case 'skills': return renderSkills();
      case 'languages': return renderLanguages();
      case 'certifications': return renderCertifications();
      case 'customSections': return renderCustomSections();
      default: return null;
    }
  };

  // Render contacts utility
  const renderContactInfo = (layoutType) => {
    const items = [];
    if (personal.email) items.push({ type: 'email', value: personal.email, label: personal.email });
    if (personal.phone) items.push({ type: 'phone', value: personal.phone, label: personal.phone });
    if (personal.location) items.push({ type: 'location', value: personal.location, label: personal.location });
    if (personal.website) items.push({ type: 'website', value: personal.website, label: personal.website });
    if (personal.linkedin) items.push({ type: 'linkedin', value: personal.linkedin, label: personal.linkedin.replace(/^(https?:\/\/)?(www\.)?/, '') });
    if (personal.github) items.push({ type: 'github', value: personal.github, label: personal.github.replace(/^(https?:\/\/)?(www\.)?/, '') });

    if (layoutType === 'modern-sidebar') {
      return (
        <div className="modern-contact-list">
          {items.map((item, idx) => (
            <div key={idx} className="modern-contact-item">
              {SVG_ICONS[item.type]}
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      );
    }

    if (layoutType === 'classic-horizontal') {
      return (
        <div className="classic-contact">
          {items.map((item, idx) => (
            <span key={idx}>{item.label}</span>
          ))}
        </div>
      );
    }

    if (layoutType === 'minimal-grid') {
      return (
        <div className="minimal-contact">
          {items.map((item, idx) => (
            <span key={idx} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '12px', height: '12px', color: 'var(--cv-theme-color)', display: 'inline-block' }}>
                {SVG_ICONS[item.type]}
              </span>
              {item.label}
            </span>
          ))}
        </div>
      );
    }

    if (layoutType === 'executive-block') {
      return (
        <div className="exec-contact">
          {items.map((item, idx) => (
            <span key={idx}>{item.label}</span>
          ))}
        </div>
      );
    }
  };

  // ------------------------------------
  // TEMPLATE 1: MODERN
  // ------------------------------------
  if (template === 'modern') {
    return (
      <div className="tmpl-modern">
        {/* Left column / Sidebar */}
        <div className="tmpl-modern-left">
          {design.showPhoto && personal.photo && (
            <img src={personal.photo} alt={personal.name} className="modern-avatar" />
          )}
          
          <div style={{ marginTop: '5px' }}>
            <h3 style={{ fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--cv-theme-color)', borderBottom: '1px solid #cbd5e1', paddingBottom: '3px', marginBottom: '8px', fontWeight: '700' }}>
              Contact
            </h3>
            {renderContactInfo('modern-sidebar')}
          </div>

          {/* Render Skills, Languages, Certifications in sidebar for Modern, to save horizontal space */}
          {sectionsVisibility.skills !== false && skills && skills.length > 0 && (
            <div style={{ marginTop: '10px' }}>
              <h3 style={{ fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--cv-theme-color)', borderBottom: '1px solid #cbd5e1', paddingBottom: '3px', marginBottom: '8px', fontWeight: '700' }}>
                Skills
              </h3>
              {skills.map((item) => (
                <div key={item.id} className="modern-skill-group">
                  <div className="modern-skill-cat">{item.category}</div>
                  <div className="modern-skill-tags">{item.list}</div>
                </div>
              ))}
            </div>
          )}

          {sectionsVisibility.languages !== false && languages && languages.length > 0 && (
            <div style={{ marginTop: '10px' }}>
              <h3 style={{ fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--cv-theme-color)', borderBottom: '1px solid #cbd5e1', paddingBottom: '3px', marginBottom: '8px', fontWeight: '700' }}>
                Languages
              </h3>
              {languages.map((item) => (
                <div key={item.id} style={{ fontSize: '0.85em', marginBottom: '4px' }}>
                  <strong>{item.name}</strong>: <span style={{ color: '#475569' }}>{item.proficiency}</span>
                </div>
              ))}
            </div>
          )}

          {sectionsVisibility.certifications !== false && certifications && certifications.length > 0 && (
            <div style={{ marginTop: '10px' }}>
              <h3 style={{ fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--cv-theme-color)', borderBottom: '1px solid #cbd5e1', paddingBottom: '3px', marginBottom: '8px', fontWeight: '700' }}>
                Certificates
              </h3>
              {certifications.map((item) => (
                <div key={item.id} style={{ fontSize: '0.8em', marginBottom: '8px' }}>
                  <div style={{ fontWeight: '600' }}>{item.title}</div>
                  <div style={{ color: '#64748b' }}>{item.issuer} ({item.date.split('-')[0]})</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right column / Main info */}
        <div className="tmpl-modern-right">
          <div>
            <h1 style={{ fontSize: '2.2rem', fontWeight: '800', color: '#0f172a', lineHeight: 1.1 }}>
              {personal.name}
            </h1>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--cv-theme-color)', marginTop: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {personal.title}
            </h3>
            {personal.summary && (
              <p style={{ marginTop: '12px', fontSize: '0.92rem', color: '#475569', textAlign: 'justify', lineHeight: '1.5' }}>
                {personal.summary}
              </p>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '5px' }}>
            {/* Render Experience, Projects, Education, Custom Sections in sorted order */}
            {sectionsOrder.map((sectionKey) => {
              // We already rendered Skills, Languages, Certifications in the sidebar
              if (['skills', 'languages', 'certifications'].includes(sectionKey)) return null;
              return renderSectionByKey(sectionKey);
            })}
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------
  // TEMPLATE 2: CLASSIC (Traditional Center)
  // ------------------------------------
  if (template === 'classic') {
    return (
      <div className="tmpl-classic">
        <div className="tmpl-classic-header">
          {design.showPhoto && personal.photo && (
            <img 
              src={personal.photo} 
              alt={personal.name} 
              className="modern-avatar" 
              style={{ display: 'block', margin: '0 auto 12px auto', width: '90px', height: '90px' }} 
            />
          )}
          <h1>{personal.name}</h1>
          <div className="classic-title">{personal.title}</div>
          {renderContactInfo('classic-horizontal')}
        </div>

        {personal.summary && (
          <p className="classic-intro">{personal.summary}</p>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {sectionsOrder.map((sectionKey) => renderSectionByKey(sectionKey))}
        </div>
      </div>
    );
  }

  // ------------------------------------
  // TEMPLATE 3: MINIMALIST
  // ------------------------------------
  if (template === 'minimal') {
    return (
      <div className="tmpl-minimal">
        <div className="tmpl-minimal-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h1 style={{ fontWeight: '500' }}>{personal.name}</h1>
              <div className="minimal-title">{personal.title}</div>
            </div>
            {design.showPhoto && personal.photo && (
              <img 
                src={personal.photo} 
                alt={personal.name} 
                className="modern-avatar" 
                style={{ width: '80px', height: '80px', borderRadius: '4px', border: '1px solid #cbd5e1', margin: 0 }} 
              />
            )}
          </div>
          {renderContactInfo('minimal-grid')}
        </div>

        {personal.summary && (
          <p style={{ marginBottom: '20px', fontStyle: 'italic', fontSize: '0.95em', color: '#475569', borderLeft: '2px solid var(--cv-theme-color)', paddingLeft: '12px' }}>
            {personal.summary}
          </p>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {sectionsOrder.map((sectionKey) => renderSectionByKey(sectionKey))}
        </div>
      </div>
    );
  }

  // ------------------------------------
  // TEMPLATE 4: EXECUTIVE
  // ------------------------------------
  if (template === 'executive') {
    return (
      <div className="tmpl-executive">
        <div className="tmpl-executive-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            {design.showPhoto && personal.photo && (
              <img 
                src={personal.photo} 
                alt={personal.name} 
                style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '50%', border: '2px solid white' }} 
              />
            )}
            <div>
              <h1>{personal.name}</h1>
              <div className="exec-title">{personal.title}</div>
            </div>
          </div>
          {renderContactInfo('executive-block')}
        </div>

        {personal.summary && (
          <div style={{ marginBottom: '18px', padding: '10px 15px', backgroundColor: '#f8fafc', borderRadius: '4px', borderRight: '4px solid var(--cv-theme-color)' }}>
            <p style={{ fontSize: '0.93rem', color: '#334155', lineHeight: '1.6' }}>{personal.summary}</p>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {sectionsOrder.map((sectionKey) => {
            // Check if we can display some sections side-by-side to make it look executive
            // If Skills, Languages, Certifications are consecutive and visible, let's group them or render standard
            return renderSectionByKey(sectionKey);
          })}
        </div>
      </div>
    );
  }

  return null;
}
