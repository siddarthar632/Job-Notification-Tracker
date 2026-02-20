import React from 'react';

const Button = ({ children, variant = 'primary', onClick, style, className, ...props }) => {
    const baseStyle = {
        padding: '10px 24px', // Standardized
        borderRadius: '6px', // Subtle radius
        fontSize: '15px',
        fontWeight: 500,
        cursor: 'pointer',
        transition: 'all var(--transition-base)',
        border: '1px solid transparent',
        fontFamily: 'var(--font-sans)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        lineHeight: 1,
        ...style,
    };

    const primaryStyle = {
        backgroundColor: 'var(--accent)',
        color: '#FFFFFF',
        borderColor: 'var(--accent)',
        boxShadow: 'none', // No shadows
    };

    const secondaryStyle = {
        backgroundColor: 'transparent',
        color: 'var(--text-primary)',
        borderColor: 'var(--border-subtle)',
    };

    const appliedStyle = {
        ...baseStyle,
        ...(variant === 'primary' ? primaryStyle : secondaryStyle),
    };

    return (
        <button
            style={appliedStyle}
            onClick={onClick}
            onMouseOver={(e) => {
                if (variant === 'primary') {
                    e.currentTarget.style.backgroundColor = '#600000'; // Darker deep red
                    e.currentTarget.style.borderColor = '#600000';
                } else {
                    e.currentTarget.style.borderColor = 'var(--text-primary)';
                    e.currentTarget.style.backgroundColor = '#F5F5F5';
                }
            }}
            onMouseOut={(e) => {
                if (variant === 'primary') {
                    e.currentTarget.style.backgroundColor = 'var(--accent)';
                    e.currentTarget.style.borderColor = 'var(--accent)';
                } else {
                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                    e.currentTarget.style.backgroundColor = 'transparent';
                }
            }}
            className={className}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
