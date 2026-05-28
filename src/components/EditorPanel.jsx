import React, { useState } from 'react';
import { 
  User, Briefcase, GraduationCap, FolderGit2, Code, 
  Languages, Award, FilePlus, ChevronDown, ChevronUp, 
  Trash2, Plus, ArrowUp, ArrowDown, Image 
} from 'lucide-react';

export default function EditorPanel({ data, onChangeData }) {
  const [activeSection, setActiveSection] = useState('personal');

  const toggleSection = (sectionName) => {
    setActiveSection(activeSection === sectionName ? null : sectionName);
  };

  // Helper to update personal info
  const handlePersonalChange = (key, value) => {
    onChangeData({
      ...data,
      personal: {
        ...data.personal,
        [key]: value
      }
    });
  };

  // Profile Photo Upload (Base64 conversion)
  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        handlePersonalChange('photo', event.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    handlePersonalChange('photo', '');
  };

  // Generic List item changers
  const handleListItemChange = (section, id, key, value) => {
    const updatedList = data[section].map((item) => 
      item.id === id ? { ...item, [key]: value } : item
    );
    onChangeData({ ...data, [section]: updatedList });
  };

  const addListItem = (section, defaultObj) => {
    const newItem = {
      id: `${section}-${Date.now()}`,
      ...defaultObj
    };
    onChangeData({
      ...data,
      [section]: [...data[section], newItem]
    });
  };

  const deleteListItem = (section, id) => {
    const updatedList = data[section].filter((item) => item.id !== id);
    onChangeData({ ...data, [section]: updatedList });
  };

  const moveListItem = (section, index, direction) => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === data[section].length - 1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const newList = [...data[section]];
    
    // Swap
    const temp = newList[index];
    newList[index] = newList[targetIndex];
    newList[targetIndex] = temp;

    onChangeData({ ...data, [section]: newList });
  };

  // Specific Custom Section handlers
  const handleCustomSectionChange = (id, key, value) => {
    const updated = data.customSections.map((sect) => 
      sect.id === id ? { ...sect, [key]: value } : sect
    );
    onChangeData({ ...data, customSections: updated });
  };

  return (
    <div className="tab-content">
      {/* 1. PERSONAL INFORMATION */}
      <div className="accordion-item">
        <button className="accordion-header" onClick={() => toggleSection('personal')}>
          <div className="accordion-header-left">
            <User size={18} className="accordion-icon" />
            <span>Personal Information</span>
          </div>
          {activeSection === 'personal' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {activeSection === 'personal' && (
          <div className="accordion-body">
            {/* Photo Uploader */}
            <div className="photo-uploader">
              <div className="photo-preview-placeholder">
                {data.personal.photo ? (
                  <img src={data.personal.photo} alt="Preview" />
                ) : (
                  <Image size={24} />
                )}
              </div>
              <div className="upload-btn-wrapper">
                <label className="btn btn-primary" style={{ cursor: 'pointer', display: 'inline-flex', marginBottom: '0.5rem' }}>
                  <Plus size={14} />
                  <span>Upload Photo</span>
                  <input type="file" accept="image/*" className="file-input" onChange={handlePhotoUpload} />
                </label>
                {data.personal.photo && (
                  <button className="btn btn-danger btn-ctrl" onClick={handleRemovePhoto} style={{ marginLeft: '0.5rem', display: 'inline-flex' }}>
                    <Trash2 size={14} />
                  </button>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
                  <input 
                    type="checkbox" 
                    id="showPhoto" 
                    checked={data.design.showPhoto !== false} 
                    onChange={(e) => onChangeData({
                      ...data,
                      design: { ...data.design, showPhoto: e.target.checked }
                    })}
                  />
                  <label htmlFor="showPhoto" className="form-label" style={{ margin: 0, cursor: 'pointer' }}>Show photo in CV</label>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input 
                type="text" 
                className="form-control" 
                value={data.personal.name} 
                onChange={(e) => handlePersonalChange('name', e.target.value)} 
                placeholder="e.g. John Doe"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Professional Title</label>
              <input 
                type="text" 
                className="form-control" 
                value={data.personal.title} 
                onChange={(e) => handlePersonalChange('title', e.target.value)} 
                placeholder="e.g. Senior Product Designer"
              />
            </div>
            <div className="form-group row-2">
              <div>
                <label className="form-label">Email</label>
                <input 
                  type="email" 
                  className="form-control" 
                  value={data.personal.email} 
                  onChange={(e) => handlePersonalChange('email', e.target.value)} 
                  placeholder="e.g. email@example.com"
                />
              </div>
              <div>
                <label className="form-label">Phone</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={data.personal.phone} 
                  onChange={(e) => handlePersonalChange('phone', e.target.value)} 
                  placeholder="e.g. +1 (555) 000-0000"
                />
              </div>
            </div>
            <div className="form-group row-2">
              <div>
                <label className="form-label">Location</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={data.personal.location} 
                  onChange={(e) => handlePersonalChange('location', e.target.value)} 
                  placeholder="e.g. New York, NY"
                />
              </div>
              <div>
                <label className="form-label">Website</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={data.personal.website} 
                  onChange={(e) => handlePersonalChange('website', e.target.value)} 
                  placeholder="e.g. portfolio.com"
                />
              </div>
            </div>
            <div className="form-group row-2">
              <div>
                <label className="form-label">LinkedIn</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={data.personal.linkedin} 
                  onChange={(e) => handlePersonalChange('linkedin', e.target.value)} 
                  placeholder="linkedin.com/in/username"
                />
              </div>
              <div>
                <label className="form-label">GitHub</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={data.personal.github} 
                  onChange={(e) => handlePersonalChange('github', e.target.value)} 
                  placeholder="github.com/username"
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Professional Summary</label>
              <textarea 
                className="form-control" 
                rows="4"
                value={data.personal.summary} 
                onChange={(e) => handlePersonalChange('summary', e.target.value)} 
                placeholder="A brief 3-4 sentence summary outlining your core experience and skills..."
              />
            </div>
          </div>
        )}
      </div>

      {/* 2. WORK EXPERIENCE */}
      <div className="accordion-item">
        <button className="accordion-header" onClick={() => toggleSection('experience')}>
          <div className="accordion-header-left">
            <Briefcase size={18} className="accordion-icon" />
            <span>Work Experience</span>
          </div>
          {activeSection === 'experience' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {activeSection === 'experience' && (
          <div className="accordion-body">
            {data.experience.map((item, idx) => (
              <div key={item.id} className="list-item-wrapper">
                <div className="list-item-controls">
                  <button className="btn-ctrl" onClick={() => moveListItem('experience', idx, 'up')} disabled={idx === 0} title="Move Up">
                    <ArrowUp size={14} />
                  </button>
                  <button className="btn-ctrl" onClick={() => moveListItem('experience', idx, 'down')} disabled={idx === data.experience.length - 1} title="Move Down">
                    <ArrowDown size={14} />
                  </button>
                  <button className="btn-ctrl delete" onClick={() => deleteListItem('experience', item.id)} title="Delete Entry">
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="form-group row-2">
                  <div>
                    <label className="form-label">Company</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={item.company} 
                      onChange={(e) => handleListItemChange('experience', item.id, 'company', e.target.value)} 
                      placeholder="e.g. Google"
                    />
                  </div>
                  <div>
                    <label className="form-label">Job Title</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={item.title} 
                      onChange={(e) => handleListItemChange('experience', item.id, 'title', e.target.value)} 
                      placeholder="e.g. Front End Developer"
                    />
                  </div>
                </div>
                <div className="form-group row-2">
                  <div>
                    <label className="form-label">Location</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={item.location} 
                      onChange={(e) => handleListItemChange('experience', item.id, 'location', e.target.value)} 
                      placeholder="e.g. Mountain View, CA"
                    />
                  </div>
                  <div>
                    <label className="form-label">Start Date</label>
                    <input 
                      type="month" 
                      className="form-control" 
                      value={item.start} 
                      onChange={(e) => handleListItemChange('experience', item.id, 'start', e.target.value)} 
                    />
                  </div>
                </div>
                <div className="form-group row-2">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1.25rem' }}>
                    <input 
                      type="checkbox" 
                      id={`current-${item.id}`} 
                      checked={item.current || false} 
                      onChange={(e) => handleListItemChange('experience', item.id, 'current', e.target.checked)} 
                    />
                    <label htmlFor={`current-${item.id}`} className="form-label" style={{ margin: 0, cursor: 'pointer' }}>Current Position</label>
                  </div>
                  {!item.current && (
                    <div>
                      <label className="form-label">End Date</label>
                      <input 
                        type="month" 
                        className="form-control" 
                        value={item.end || ''} 
                        onChange={(e) => handleListItemChange('experience', item.id, 'end', e.target.value)} 
                      />
                    </div>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Description (use bullet points)</label>
                  <textarea 
                    className="form-control" 
                    rows="4"
                    value={item.description} 
                    onChange={(e) => handleListItemChange('experience', item.id, 'description', e.target.value)} 
                    placeholder="• Developed interactive dashboard...&#10;• Led optimization of database queries..."
                  />
                </div>
              </div>
            ))}
            <button 
              className="add-item-btn" 
              onClick={() => addListItem('experience', { company: '', title: '', location: '', start: '', end: '', current: false, description: '' })}
            >
              <Plus size={16} />
              <span>Add Work Experience</span>
            </button>
          </div>
        )}
      </div>

      {/* 3. EDUCATION */}
      <div className="accordion-item">
        <button className="accordion-header" onClick={() => toggleSection('education')}>
          <div className="accordion-header-left">
            <GraduationCap size={18} className="accordion-icon" />
            <span>Education</span>
          </div>
          {activeSection === 'education' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {activeSection === 'education' && (
          <div className="accordion-body">
            {data.education.map((item, idx) => (
              <div key={item.id} className="list-item-wrapper">
                <div className="list-item-controls">
                  <button className="btn-ctrl" onClick={() => moveListItem('education', idx, 'up')} disabled={idx === 0}>
                    <ArrowUp size={14} />
                  </button>
                  <button className="btn-ctrl" onClick={() => moveListItem('education', idx, 'down')} disabled={idx === data.education.length - 1}>
                    <ArrowDown size={14} />
                  </button>
                  <button className="btn-ctrl delete" onClick={() => deleteListItem('education', item.id)}>
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="form-group row-2">
                  <div>
                    <label className="form-label">School / University</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={item.school} 
                      onChange={(e) => handleListItemChange('education', item.id, 'school', e.target.value)} 
                      placeholder="e.g. Stanford University"
                    />
                  </div>
                  <div>
                    <label className="form-label">Degree / Major</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={item.degree} 
                      onChange={(e) => handleListItemChange('education', item.id, 'degree', e.target.value)} 
                      placeholder="e.g. M.S. in Software Engineering"
                    />
                  </div>
                </div>
                <div className="form-group row-2">
                  <div>
                    <label className="form-label">Location</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={item.location} 
                      onChange={(e) => handleListItemChange('education', item.id, 'location', e.target.value)} 
                      placeholder="e.g. Stanford, CA"
                    />
                  </div>
                  <div>
                    <label className="form-label">Dates / Graduation Year</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={item.date} 
                      onChange={(e) => handleListItemChange('education', item.id, 'date', e.target.value)} 
                      placeholder="e.g. 2018 — 2022"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Achievements / Details (Optional)</label>
                  <textarea 
                    className="form-control" 
                    rows="2"
                    value={item.description} 
                    onChange={(e) => handleListItemChange('education', item.id, 'description', e.target.value)} 
                    placeholder="e.g. Completed with Honors. G.P.A 3.9."
                  />
                </div>
              </div>
            ))}
            <button 
              className="add-item-btn" 
              onClick={() => addListItem('education', { school: '', degree: '', location: '', date: '', description: '' })}
            >
              <Plus size={16} />
              <span>Add Education</span>
            </button>
          </div>
        )}
      </div>

      {/* 4. PROJECTS */}
      <div className="accordion-item">
        <button className="accordion-header" onClick={() => toggleSection('projects')}>
          <div className="accordion-header-left">
            <FolderGit2 size={18} className="accordion-icon" />
            <span>Projects</span>
          </div>
          {activeSection === 'projects' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {activeSection === 'projects' && (
          <div className="accordion-body">
            {data.projects.map((item, idx) => (
              <div key={item.id} className="list-item-wrapper">
                <div className="list-item-controls">
                  <button className="btn-ctrl" onClick={() => moveListItem('projects', idx, 'up')} disabled={idx === 0}>
                    <ArrowUp size={14} />
                  </button>
                  <button className="btn-ctrl" onClick={() => moveListItem('projects', idx, 'down')} disabled={idx === data.projects.length - 1}>
                    <ArrowDown size={14} />
                  </button>
                  <button className="btn-ctrl delete" onClick={() => deleteListItem('projects', item.id)}>
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="form-group row-2">
                  <div>
                    <label className="form-label">Project Title</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={item.title} 
                      onChange={(e) => handleListItemChange('projects', item.id, 'title', e.target.value)} 
                      placeholder="e.g. Chat App"
                    />
                  </div>
                  <div>
                    <label className="form-label">Project Link (Optional)</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={item.link} 
                      onChange={(e) => handleListItemChange('projects', item.id, 'link', e.target.value)} 
                      placeholder="github.com/user/project"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Technologies Used</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    value={item.technologies} 
                    onChange={(e) => handleListItemChange('projects', item.id, 'technologies', e.target.value)} 
                    placeholder="e.g. React, Node.js, WebSocket"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea 
                    className="form-control" 
                    rows="3"
                    value={item.description} 
                    onChange={(e) => handleListItemChange('projects', item.id, 'description', e.target.value)} 
                    placeholder="Brief description of project features and your contributions..."
                  />
                </div>
              </div>
            ))}
            <button 
              className="add-item-btn" 
              onClick={() => addListItem('projects', { title: '', link: '', technologies: '', description: '' })}
            >
              <Plus size={16} />
              <span>Add Project</span>
            </button>
          </div>
        )}
      </div>

      {/* 5. SKILLS */}
      <div className="accordion-item">
        <button className="accordion-header" onClick={() => toggleSection('skills')}>
          <div className="accordion-header-left">
            <Code size={18} className="accordion-icon" />
            <span>Skills</span>
          </div>
          {activeSection === 'skills' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {activeSection === 'skills' && (
          <div className="accordion-body">
            {data.skills.map((item, idx) => (
              <div key={item.id} className="list-item-wrapper">
                <div className="list-item-controls">
                  <button className="btn-ctrl" onClick={() => moveListItem('skills', idx, 'up')} disabled={idx === 0}>
                    <ArrowUp size={14} />
                  </button>
                  <button className="btn-ctrl" onClick={() => moveListItem('skills', idx, 'down')} disabled={idx === data.skills.length - 1}>
                    <ArrowDown size={14} />
                  </button>
                  <button className="btn-ctrl delete" onClick={() => deleteListItem('skills', item.id)}>
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="form-group">
                  <label className="form-label">Category Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    value={item.category} 
                    onChange={(e) => handleListItemChange('skills', item.id, 'category', e.target.value)} 
                    placeholder="e.g. Programming Languages"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Skills (comma separated list)</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    value={item.list} 
                    onChange={(e) => handleListItemChange('skills', item.id, 'list', e.target.value)} 
                    placeholder="e.g. JavaScript, Python, C++"
                  />
                </div>
              </div>
            ))}
            <button 
              className="add-item-btn" 
              onClick={() => addListItem('skills', { category: '', list: '' })}
            >
              <Plus size={16} />
              <span>Add Skill Category</span>
            </button>
          </div>
        )}
      </div>

      {/* 6. LANGUAGES */}
      <div className="accordion-item">
        <button className="accordion-header" onClick={() => toggleSection('languages')}>
          <div className="accordion-header-left">
            <Languages size={18} className="accordion-icon" />
            <span>Languages</span>
          </div>
          {activeSection === 'languages' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {activeSection === 'languages' && (
          <div className="accordion-body">
            {data.languages.map((item, idx) => (
              <div key={item.id} className="list-item-wrapper">
                <div className="list-item-controls">
                  <button className="btn-ctrl" onClick={() => moveListItem('languages', idx, 'up')} disabled={idx === 0}>
                    <ArrowUp size={14} />
                  </button>
                  <button className="btn-ctrl" onClick={() => moveListItem('languages', idx, 'down')} disabled={idx === data.languages.length - 1}>
                    <ArrowDown size={14} />
                  </button>
                  <button className="btn-ctrl delete" onClick={() => deleteListItem('languages', item.id)}>
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="form-group row-2">
                  <div>
                    <label className="form-label">Language</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={item.name} 
                      onChange={(e) => handleListItemChange('languages', item.id, 'name', e.target.value)} 
                      placeholder="e.g. English"
                    />
                  </div>
                  <div>
                    <label className="form-label">Proficiency</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={item.proficiency} 
                      onChange={(e) => handleListItemChange('languages', item.id, 'proficiency', e.target.value)} 
                      placeholder="e.g. Fluent, Native, Conversational"
                    />
                  </div>
                </div>
              </div>
            ))}
            <button 
              className="add-item-btn" 
              onClick={() => addListItem('languages', { name: '', proficiency: '' })}
            >
              <Plus size={16} />
              <span>Add Language</span>
            </button>
          </div>
        )}
      </div>

      {/* 7. CERTIFICATIONS */}
      <div className="accordion-item">
        <button className="accordion-header" onClick={() => toggleSection('certifications')}>
          <div className="accordion-header-left">
            <Award size={18} className="accordion-icon" />
            <span>Certifications</span>
          </div>
          {activeSection === 'certifications' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {activeSection === 'certifications' && (
          <div className="accordion-body">
            {data.certifications.map((item, idx) => (
              <div key={item.id} className="list-item-wrapper">
                <div className="list-item-controls">
                  <button className="btn-ctrl" onClick={() => moveListItem('certifications', idx, 'up')} disabled={idx === 0}>
                    <ArrowUp size={14} />
                  </button>
                  <button className="btn-ctrl" onClick={() => moveListItem('certifications', idx, 'down')} disabled={idx === data.certifications.length - 1}>
                    <ArrowDown size={14} />
                  </button>
                  <button className="btn-ctrl delete" onClick={() => deleteListItem('certifications', item.id)}>
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="form-group row-2">
                  <div>
                    <label className="form-label">Certification Title</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={item.title} 
                      onChange={(e) => handleListItemChange('certifications', item.id, 'title', e.target.value)} 
                      placeholder="e.g. AWS Solutions Architect"
                    />
                  </div>
                  <div>
                    <label className="form-label">Issuer</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={item.issuer} 
                      onChange={(e) => handleListItemChange('certifications', item.id, 'issuer', e.target.value)} 
                      placeholder="e.g. Amazon Web Services"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Date Earned (e.g. Year or Year-Month)</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    value={item.date} 
                    onChange={(e) => handleListItemChange('certifications', item.id, 'date', e.target.value)} 
                    placeholder="e.g. 2023 or 2023-08"
                  />
                </div>
              </div>
            ))}
            <button 
              className="add-item-btn" 
              onClick={() => addListItem('certifications', { title: '', issuer: '', date: '' })}
            >
              <Plus size={16} />
              <span>Add Certification</span>
            </button>
          </div>
        )}
      </div>

      {/* 8. CUSTOM SECTIONS */}
      <div className="accordion-item">
        <button className="accordion-header" onClick={() => toggleSection('custom')}>
          <div className="accordion-header-left">
            <FilePlus size={18} className="accordion-icon" />
            <span>Custom Sections</span>
          </div>
          {activeSection === 'custom' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {activeSection === 'custom' && (
          <div className="accordion-body">
            {data.customSections.map((sect) => (
              <div key={sect.id} className="list-item-wrapper">
                <div className="list-item-controls">
                  <button className="btn-ctrl delete" onClick={() => deleteListItem('customSections', sect.id)}>
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="form-group">
                  <label className="form-label">Section Heading</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    value={sect.heading} 
                    onChange={(e) => handleCustomSectionChange(sect.id, 'heading', e.target.value)} 
                    placeholder="e.g. Achievements, Publications, Interests"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Section Content</label>
                  <textarea 
                    className="form-control" 
                    rows="4"
                    value={sect.items} 
                    onChange={(e) => handleCustomSectionChange(sect.id, 'items', e.target.value)} 
                    placeholder="Write details or bullet points..."
                  />
                </div>
              </div>
            ))}
            <button 
              className="add-item-btn" 
              onClick={() => addListItem('customSections', { heading: '', items: '' })}
            >
              <Plus size={16} />
              <span>Add Custom Section</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
