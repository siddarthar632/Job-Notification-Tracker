import React from 'react';
import { ChevronDown } from 'lucide-react';

const Select = ({ label, options = [], ...props }) => {
    return (
        <div style={{ marginBottom: 'var(--space-3)' }}>
            {label && (
                <label style={{
                    display: 'block',
                    marginBottom: 'var(--space-1)',
                    fontWeight: 500,
                    fontSize: '14px',
                    color: 'var(--text-primary)'
                }}>
                    {label}
                </label>
            )}
            <div style={{ position: 'relative' }}>
                <select
                    style={{
                        width: '100%',
                        padding: '12px',
                        borderRadius: '4px',
                        border: '1px solid var(--border-subtle)',
                        fontSize: '16px',
                        fontFamily: 'var(--font-sans)',
                        backgroundColor: '#FFFFFF',
                        appearance: 'none', // Remove default arrow
                        outline: 'none',
                        cursor: 'pointer'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border-subtle)'}
                    {...props}
                >
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
                <ChevronDown
                    size={20}
                    style={{
                        position: 'absolute',
                        right: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        pointerEvents: 'none',
                        color: 'var(--text-secondary)'
                    }}
                />
            </div>
        </div>
    );
};

export default Select;
