import React, { useState, useEffect } from 'react';
import Button from '../components/Button';
import Input from '../components/Input';
import Select from '../components/Select';

const Settings = () => {
    const [formData, setFormData] = useState({
        roleKeywords: '',
        preferredLocations: [], // Storing as array for multi-select logic, but simplification for now: we'll store as simple array
        preferredMode: [],
        experienceLevel: '',
        skills: '',
        minMatchScore: 40
    });

    const [notification, setNotification] = useState('');

    useEffect(() => {
        const saved = localStorage.getItem('jobTrackerPreferences');
        if (saved) {
            setFormData(JSON.parse(saved));
        }
    }, []);

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleModeChange = (mode) => {
        setFormData(prev => {
            const modes = prev.preferredMode.includes(mode)
                ? prev.preferredMode.filter(m => m !== mode)
                : [...prev.preferredMode, mode];
            return { ...prev, preferredMode: modes };
        });
    };

    const handleSave = () => {
        localStorage.setItem('jobTrackerPreferences', JSON.stringify(formData));
        setNotification('Preferences saved successfully!');
        setTimeout(() => setNotification(''), 3000);
    };

    // Helper for Location multi-select simulation via simple parsing or fixed options
    // For this iteration, we'll use a fixed set of Indian tech hubs for the select, but allow multiple if we had a multi-select component.
    // Since we have a simple Select component, we will treat Location as "Primary Location" for now to keep UI simple, 
    // OR we can implement a simple checkbox list for locations. 
    // Let's use a standard list of locations for Indian context.
    const locationsList = ['Bangalore', 'Hyderabad', 'Pune', 'Chennai', 'Mumbai', 'Gurgaon', 'Noida', 'Remote'];

    const handleLocationToggle = (loc) => {
        setFormData(prev => {
            const locs = prev.preferredLocations || [];
            const newLocs = locs.includes(loc) ? locs.filter(l => l !== loc) : [...locs, loc];
            return { ...prev, preferredLocations: newLocs };
        });
    };

    return (
        <div style={{ maxWidth: '720px', margin: '0 auto', paddingTop: 'var(--space-4)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                <h2 style={{
                    fontSize: '32px',
                    fontFamily: 'var(--font-serif)'
                }}>
                    Preferences
                </h2>
                {notification && (
                    <div style={{ color: 'var(--color-success)', fontWeight: 500 }}>{notification}</div>
                )}
            </div>

            <p style={{
                color: 'var(--text-secondary)',
                marginBottom: 'var(--space-4)'
            }}>
                Configure your job discovery settings to activate intelligent matching.
            </p>

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-4)',
                backgroundColor: '#FFF',
                padding: 'var(--space-4)',
                borderRadius: '8px',
                border: '1px solid var(--border-subtle)'
            }}>

                {/* Role Keywords */}
                <Input
                    label="Role Keywords (comma separated)"
                    placeholder="e.g. React Developer, Frontend Engineer, SDE"
                    value={formData.roleKeywords}
                    onChange={(e) => handleChange('roleKeywords', e.target.value)}
                />

                {/* Skills */}
                <Input
                    label="Key Skills (comma separated)"
                    placeholder="e.g. React, Node.js, Python, SQL"
                    value={formData.skills}
                    onChange={(e) => handleChange('skills', e.target.value)}
                />

                {/* Locations */}
                <div>
                    <label style={{ display: 'block', marginBottom: 'var(--space-1)', fontWeight: 500, fontSize: '14px' }}>Preferred Locations</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {locationsList.map(loc => (
                            <button
                                key={loc}
                                onClick={() => handleLocationToggle(loc)}
                                style={{
                                    padding: '6px 12px',
                                    borderRadius: '16px',
                                    border: `1px solid ${formData.preferredLocations?.includes(loc) ? 'var(--accent)' : 'var(--border-subtle)'}`,
                                    backgroundColor: formData.preferredLocations?.includes(loc) ? '#FFF0F0' : '#FFF',
                                    color: formData.preferredLocations?.includes(loc) ? 'var(--accent)' : 'var(--text-primary)',
                                    cursor: 'pointer',
                                    fontSize: '14px'
                                }}
                            >
                                {loc}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Mode */}
                <div>
                    <label style={{ display: 'block', marginBottom: 'var(--space-1)', fontWeight: 500, fontSize: '14px' }}>Work Mode</label>
                    <div style={{ display: 'flex', gap: '16px' }}>
                        {['Remote', 'Hybrid', 'Onsite'].map(mode => (
                            <label key={mode} style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                                <input
                                    type="checkbox"
                                    checked={formData.preferredMode.includes(mode)}
                                    onChange={() => handleModeChange(mode)}
                                />
                                {mode}
                            </label>
                        ))}
                    </div>
                </div>

                {/* Experience Level */}
                <Select
                    label="Experience Level"
                    value={formData.experienceLevel}
                    onChange={(e) => handleChange('experienceLevel', e.target.value)}
                    options={[
                        { value: '', label: 'Select Level' },
                        { value: 'Fresher', label: 'Fresher / Intern' },
                        { value: '0-1', label: '0-1 Years' },
                        { value: '1-3', label: '1-3 Years' },
                        { value: '3-5', label: '3-5 Years' }
                    ]}
                />

                {/* Min Match Score */}
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <label style={{ fontWeight: 500, fontSize: '14px' }}>Minimum Match Score Threshold</label>
                        <span style={{ fontWeight: 700, color: 'var(--accent)' }}>{formData.minMatchScore}</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={formData.minMatchScore}
                        onChange={(e) => handleChange('minMatchScore', parseInt(e.target.value))}
                        style={{ width: '100%', accentColor: 'var(--accent)' }}
                    />
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                        Jobs below this score will be hidden when "Show Matches Only" is enabled.
                    </div>
                </div>

                <div style={{ marginTop: 'var(--space-2)', display: 'flex', justifyContent: 'flex-end' }}>
                    <Button onClick={handleSave} style={{ minWidth: '120px' }}>Save Preferences</Button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
