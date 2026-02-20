import React from 'react';

const PlaceholderPage = ({ title }) => {
    return (
        <div style={{
            paddingTop: 'var(--space-4)',
            maxWidth: '720px'
        }}>
            <h1 style={{
                fontSize: '48px',
                marginBottom: 'var(--space-2)',
                color: 'var(--text-primary)'
            }}>
                {title}
            </h1>
            <p style={{
                fontSize: '18px',
                color: 'var(--text-secondary)',
                lineHeight: 1.6
            }}>
                This section will be built in the next step.
            </p>
        </div>
    );
};

export default PlaceholderPage;
