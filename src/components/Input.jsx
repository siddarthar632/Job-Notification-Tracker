import React from 'react';

const Input = ({ label, placeholder, type = 'text', ...props }) => {
    return (
        <div style={{ marginBottom: 'var(--space-3)' }}>
            {label && (
                <label style={{
                    display: 'block',
                    marginBottom: '8px',
                    fontWeight: 500,
                    fontSize: '14px',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-sans)'
                }}>
                    {label}
                </label>
            )}
            <input
                type={type}
                placeholder={placeholder}
                style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '6px',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '15px',
                    fontFamily: 'var(--font-sans)',
                    backgroundColor: '#FFFFFF',
                    outline: 'none',
                    transition: 'border-color var(--transition-base)',
                    boxShadow: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border-subtle)'}
                {...props}
            />
        </div>
    );
};

export default Input;
