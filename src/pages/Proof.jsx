import React, { useState, useEffect } from 'react';
import { CheckCircle, Circle, Copy, ExternalLink, Rocket } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';

const STEPS = [
    { id: 1, label: 'Project Setup & Design System', status: 'Completed' },
    { id: 2, label: 'Job Data & Dashboard Logic', status: 'Completed' },
    { id: 3, label: 'Smart Matching Engine', status: 'Completed' },
    { id: 4, label: 'Job Status Tracking', status: 'Completed' },
    { id: 5, label: 'Daily Digest System', status: 'Completed' },
    { id: 6, label: 'Saved & Settings Pages', status: 'Completed' },
    { id: 7, label: 'Test Checklist System', status: 'Completed' },
    { id: 8, label: 'Final Polish & Proof', status: 'Completed' }
];

const Proof = () => {
    const [links, setLinks] = useState({
        lovable: '',
        github: '',
        deployed: ''
    });
    const [testPassed, setTestPassed] = useState(false);
    const [isShipped, setIsShipped] = useState(false);

    useEffect(() => {
        // Load Links
        const storedLinks = JSON.parse(localStorage.getItem('jobTrackerArtifacts')) || {};
        setLinks(prev => ({ ...prev, ...storedLinks }));

        // Check Tests
        const storedTests = JSON.parse(localStorage.getItem('jobTrackerTestStatus')) || {};
        const passedCount = Object.values(storedTests).filter(Boolean).length;
        setTestPassed(passedCount === 10);
    }, []);

    useEffect(() => {
        // Update Shipped Status
        const hasLinks = links.lovable && links.github && links.deployed;
        setIsShipped(hasLinks && testPassed);

        // Save Links
        localStorage.setItem('jobTrackerArtifacts', JSON.stringify(links));
    }, [links, testPassed]);

    const handleLinkChange = (key, value) => {
        setLinks(prev => ({ ...prev, [key]: value }));
    };

    const copySubmission = () => {
        const text = `Job Notification Tracker — Final Submission

Lovable Project:
${links.lovable}

GitHub Repository:
${links.github}

Live Deployment:
${links.deployed}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced`;

        navigator.clipboard.writeText(text);
        alert('Submission copied to clipboard!');
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', paddingTop: 'var(--space-4)', paddingBottom: 'var(--space-5)' }}>

            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-5)' }}>
                <h1 style={{ fontFamily: 'var(--font-serif)', marginBottom: '8px' }}>Project 1 — Job Notification Tracker</h1>
                <div style={{
                    display: 'inline-block',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: 600,
                    backgroundColor: isShipped ? '#E8F5E9' : '#FFF3E0',
                    color: isShipped ? '#2E7D32' : '#EF6C00',
                    border: `1px solid ${isShipped ? '#A5D6A7' : '#FFE0B2'}`
                }}>
                    {isShipped ? 'SHIPPED' : 'IN PROGRESS'}
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>

                {/* A) Step Completion Summary */}
                <div style={{ backgroundColor: '#FFF', padding: 'var(--space-4)', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                    <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: 'var(--space-3)' }}>Development Steps</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {STEPS.map(step => (
                            <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px' }}>
                                <CheckCircle size={18} color="var(--color-success)" />
                                <span style={{ color: '#333' }}>{step.label}</span>
                            </div>
                        ))}
                    </div>
                    {!testPassed && (
                        <div style={{ marginTop: '16px', fontSize: '13px', color: '#D32F2F', backgroundColor: '#FFEBEE', padding: '8px', borderRadius: '4px' }}>
                            ⚠️ Test Checklist incomplete (Must be 10/10)
                        </div>
                    )}
                </div>

                {/* B) Artifact Collection */}
                <div style={{ backgroundColor: '#FFF', padding: 'var(--space-4)', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                    <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: 'var(--space-3)' }}>Project Artifacts</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '4px' }}>Lovable Project Link</label>
                            <Input
                                placeholder="https://lovable.dev/..."
                                value={links.lovable}
                                onChange={(e) => handleLinkChange('lovable', e.target.value)}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '4px' }}>GitHub Repository Link</label>
                            <Input
                                placeholder="https://github.com/..."
                                value={links.github}
                                onChange={(e) => handleLinkChange('github', e.target.value)}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '4px' }}>Deployed URL</label>
                            <Input
                                placeholder="https://..."
                                value={links.deployed}
                                onChange={(e) => handleLinkChange('deployed', e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Submission Section */}
            <div style={{ marginTop: 'var(--space-4)', backgroundColor: '#F9FAFB', padding: 'var(--space-4)', borderRadius: '8px', border: '1px solid #E0E0E0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h3 style={{ fontFamily: 'var(--font-serif)', margin: 0 }}>Final Submission</h3>
                    <Button onClick={copySubmission} disabled={!isShipped} variant={isShipped ? 'primary' : 'secondary'} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Copy size={16} /> Copy Final Submission
                    </Button>
                </div>

                <div style={{
                    fontFamily: 'monospace',
                    fontSize: '13px',
                    backgroundColor: '#FFF',
                    padding: '16px',
                    borderRadius: '4px',
                    border: '1px solid #EEE',
                    color: '#555',
                    whiteSpace: 'pre-wrap'
                }}>
                    {`Job Notification Tracker — Final Submission

Lovable Project:
${links.lovable || '[Link]'}

GitHub Repository:
${links.github || '[Link]'}

Live Deployment:
${links.deployed || '[Link]'}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced`}
                </div>

                {isShipped && (
                    <div style={{ marginTop: '16px', textAlign: 'center', color: '#2E7D32', fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                        <Rocket size={18} />
                        Project 1 Shipped Successfully.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Proof;
