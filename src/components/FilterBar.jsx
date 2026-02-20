import React from 'react';
import { Search } from 'lucide-react';

const FilterBar = ({ filters, onFilterChange, showMatchesOnly, setShowMatchesOnly, hasPreferences }) => {
    const handleChange = (key, value) => {
        onFilterChange({ ...filters, [key]: value });
    };

    return (
        <div style={{
            backgroundColor: '#FFF',
            padding: 'var(--space-3)',
            borderRadius: '8px',
            border: '1px solid var(--border-subtle)',
            marginBottom: 'var(--space-4)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--space-2)',
            alignItems: 'center'
        }}>
            {/* Search Input */}
            <div style={{ flex: '2 1 300px', position: 'relative' }}>
                <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#888' }} />
                <input
                    type="text"
                    placeholder="Search by role or company..."
                    value={filters.search}
                    onChange={(e) => handleChange('search', e.target.value)}
                    style={{
                        width: '100%',
                        padding: '10px 10px 10px 36px',
                        borderRadius: '4px',
                        border: '1px solid #E0E0E0',
                        fontSize: '14px',
                        outline: 'none'
                    }}
                />
            </div>

            {/* Dropdowns */}
            <FilterSelect
                value={filters.location}
                onChange={(v) => handleChange('location', v)}
                options={['All Locations', 'Remote', 'Bangalore', 'Mumbai', 'Pune', 'Hyderabad', 'Chennai', 'Gurgaon', 'Noida']}
            />

            <FilterSelect
                value={filters.mode}
                onChange={(v) => handleChange('mode', v)}
                options={['All Modes', 'Remote', 'Hybrid', 'Onsite']}
            />

            <FilterSelect
                value={filters.experience}
                onChange={(v) => handleChange('experience', v)}
                options={['All Experience', 'Fresher', '0-1', '1-3', '3-5']}
            />

            <FilterSelect
                value={filters.source}
                onChange={(v) => handleChange('source', v)}
                options={['All Sources', 'LinkedIn', 'Naukri', 'Indeed']}
            />

            <FilterSelect
                value={filters.status}
                onChange={(v) => handleChange('status', v)}
                options={['All Status', 'Not Applied', 'Applied', 'Selected', 'Rejected']}
            />

            <div style={{ width: '1px', height: '20px', backgroundColor: '#DDD', margin: '0 8px' }}></div>

            <FilterSelect
                value={filters.sortBy}
                onChange={(v) => handleChange('sortBy', v)}
                options={['Latest', 'Match Score']}
            />

            {/* Toggle Switch */}
            {hasPreferences && (
                <div
                    onClick={() => setShowMatchesOnly(!showMatchesOnly)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        cursor: 'pointer',
                        userSelect: 'none',
                        padding: '8px 12px',
                        borderRadius: '20px',
                        backgroundColor: showMatchesOnly ? '#F0F9F0' : 'transparent',
                        border: `1px solid ${showMatchesOnly ? 'var(--color-success)' : 'transparent'}`
                    }}
                >
                    <div style={{
                        width: '36px',
                        height: '20px',
                        backgroundColor: showMatchesOnly ? 'var(--accent)' : '#CCC',
                        borderRadius: '10px',
                        position: 'relative',
                        transition: 'background-color 0.2s'
                    }}>
                        <div style={{
                            width: '16px',
                            height: '16px',
                            backgroundColor: '#FFF',
                            borderRadius: '50%',
                            position: 'absolute',
                            top: '2px',
                            left: showMatchesOnly ? '18px' : '2px',
                            transition: 'left 0.2s'
                        }}></div>
                    </div>
                    <span style={{ fontSize: '14px', fontWeight: 500 }}>Show Matches Only</span>
                </div>
            )}
        </div>
    );
};

const FilterSelect = ({ value, onChange, options }) => (
    <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
            padding: '10px',
            borderRadius: '4px',
            border: '1px solid #E0E0E0',
            fontSize: '14px',
            backgroundColor: '#FFF',
            flex: '1 1 120px',
            cursor: 'pointer'
        }}
    >
        {options.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
        ))}
    </select>
);

export default FilterBar;
