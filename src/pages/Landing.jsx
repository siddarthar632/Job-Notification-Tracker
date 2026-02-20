import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '60vh',
            textAlign: 'center',
            padding: 'var(--space-4)'
        }}>
            <h1 style={{
                fontSize: '56px',
                marginBottom: 'var(--space-3)',
                maxWidth: '800px',
                lineHeight: 1.1
            }}>
                Stop Missing The Right Jobs.
            </h1>
            <p style={{
                fontSize: '20px',
                color: 'var(--text-secondary)',
                marginBottom: 'var(--space-5)',
                maxWidth: '600px',
                lineHeight: 1.6
            }}>
                Precision-matched job discovery delivered daily at 9AM.
            </p>
            <Button
                onClick={() => navigate('/settings')}
                style={{ padding: '16px 40px', fontSize: '18px' }}
            >
                Start Tracking
            </Button>
        </div>
    );
};

export default Landing;
