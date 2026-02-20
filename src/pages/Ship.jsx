import React, { useEffect, useState } from 'react';
import { Rocket, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const Ship = () => {
    const [isLocked, setIsLocked] = useState(true);

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('jobTrackerTestStatus')) || {};
        const checkedCount = Object.values(stored).filter(Boolean).length;
        // Hardcoded 10 items requirement
        if (checkedCount === 10) {
            setIsLocked(false);
        }
    }, []);

    if (isLocked) {
        return (
            <div style={{
                height: '60vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center'
            }}>
                <div style={{
                    backgroundColor: '#FFEBEE',
                    padding: '24px',
                    borderRadius: '50%',
                    marginBottom: '24px',
                    color: '#D32F2F'
                }}>
                    <Lock size={48} />
                </div>
                <h1 style={{ fontFamily: 'var(--font-serif)', marginBottom: '16px' }}>Access Denied</h1>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', marginBottom: '32px' }}>
                    You must complete all pre-flight checks before accessing the shipping terminal.
                </p>
                <Link to="/jt/07-test">
                    <Button variant="primary">Go to Checklist</Button>
                </Link>
            </div>
        );
    }

    return (
        <div style={{
            textAlign: 'center',
            paddingTop: '60px',
            animation: 'fadeIn 0.5s ease-out'
        }}>
            <div style={{
                backgroundColor: '#E8F5E9',
                padding: '32px',
                borderRadius: '50%',
                marginBottom: '32px',
                color: '#2E7D32',
                display: 'inline-block'
            }}>
                <Rocket size={64} />
            </div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '42px', marginBottom: '24px', color: '#111' }}>
                All Systems Go!
            </h1>
            <p style={{ fontSize: '18px', color: '#555', marginBottom: '48px' }}>
                The application is verified and ready for deployment.
            </p>

            <div style={{ padding: '24px', backgroundColor: '#FAFAFA', borderRadius: '8px', maxWidth: '500px', margin: '0 auto', border: '1px solid #EEE' }}>
                <div style={{ fontSize: '12px', textTransform: 'uppercase', color: '#888', letterSpacing: '1px', marginBottom: '8px' }}>
                    Deployment Token
                </div>
                <code style={{ fontSize: '20px', fontWeight: 600, color: '#333' }}>
                    KODNEST-SHIP-2024-VERIFIED
                </code>
            </div>
        </div>
    );
};

export default Ship;
