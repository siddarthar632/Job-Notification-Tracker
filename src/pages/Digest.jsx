import React, { useState, useEffect } from 'react';
import { Mail, RefreshCw, Copy, Send } from 'lucide-react';
import Button from '../components/Button';
import { JOBS } from '../data/jobs';
import { calculateMatchScore, getScoreColor } from '../utils/scoring';
import { Link } from 'react-router-dom';

const Digest = () => {
    const [digestJobs, setDigestJobs] = useState(null);
    const [preferences, setPreferences] = useState(null);
    const [generatedDate, setGeneratedDate] = useState('');
    const [loading, setLoading] = useState(false);
    const [recentUpdates, setRecentUpdates] = useState([]);

    useEffect(() => {
        const today = new Date().toISOString().split('T')[0];
        setGeneratedDate(today);

        // Load preferences
        const prefs = JSON.parse(localStorage.getItem('jobTrackerPreferences'));
        setPreferences(prefs);

        // Check for existing digest
        const savedDigest = localStorage.getItem(`jobTrackerDigest_${today}`);
        if (savedDigest) {
            setDigestJobs(JSON.parse(savedDigest));
        }

        // Load Recent Status Updates
        const allStatuses = JSON.parse(localStorage.getItem('jobTrackerStatus')) || {};
        const updates = Object.entries(allStatuses)
            .map(([id, data]) => {
                const job = JOBS.find(j => j.id == id);
                return job ? { ...job, status: data.status, date: data.date } : null;
            })
            .filter(item => item !== null)
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);
        setRecentUpdates(updates);

    }, []);

    const generateDigest = () => {
        if (!preferences) return;

        setLoading(true);
        // Simulate API delay
        setTimeout(() => {
            const today = new Date().toISOString().split('T')[0];

            // Calculate scores for all jobs
            const scoredJobs = JOBS.map(job => ({
                ...job,
                matchScore: calculateMatchScore(job, preferences)
            }));

            // Sort: Match Score DESC, then Posted Date ASC (smaller daysAgo is better)
            const sorted = scoredJobs.sort((a, b) => {
                if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
                return a.postedDaysAgo - b.postedDaysAgo;
            });

            // Take top 10
            const top10 = sorted.slice(0, 10);

            setDigestJobs(top10);
            localStorage.setItem(`jobTrackerDigest_${today}`, JSON.stringify(top10));
            setLoading(false);
        }, 800);
    };

    const copyToClipboard = () => {
        if (!digestJobs) return;

        const text = digestJobs.map(job =>
            `Goal: ${job.title} at ${job.company}\nMatch: ${job.matchScore}%\nLink: ${job.applyUrl}\n`
        ).join('\n---\n\n');

        const header = `My Daily Job Digest - ${generatedDate}\n\n`;
        navigator.clipboard.writeText(header + text);
        alert('Digest copied to clipboard!');
    };

    const createEmailDraft = () => {
        if (!digestJobs) return;

        const subject = encodeURIComponent(`My 9AM Job Digest - ${generatedDate}`);
        const text = digestJobs.map(job =>
            `${job.title} at ${job.company} (${job.matchScore}% Match)%0ALocation: ${job.location}%0AApply: ${job.applyUrl}%0A`
        ).join('%0A--%0A%0A');

        const body = encodeURIComponent(`Here is my daily job digest:\n\n`) + text;
        window.open(`mailto:?subject=${subject}&body=${body}`);
    };

    if (!preferences) {
        return (
            <div style={{ textAlign: 'center', paddingTop: 'var(--space-5)' }}>
                <Mail size={48} color="var(--text-secondary)" style={{ marginBottom: 'var(--space-3)' }} />
                <h2 style={{ fontFamily: 'var(--font-serif)', marginBottom: 'var(--space-2)' }}>Personalization Required</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-3)' }}>
                    Set your preferences to generate a personalized digest.
                </p>
                <Link to="/settings">
                    <Button variant="primary">Go to Settings</Button>
                </Link>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '720px', margin: '0 auto', paddingTop: 'var(--space-4)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-3)' }}>
                <div>
                    <h1 style={{ fontFamily: 'var(--font-serif)', marginBottom: '4px' }}>Daily Digest</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                        Your curated list of top opportunities.
                    </p>
                </div>
                {digestJobs && (
                    <Button variant="secondary" onClick={() => localStorage.removeItem(`jobTrackerDigest_${generatedDate}`) || setDigestJobs(null)}>
                        Reset (Debug)
                    </Button>
                )}
            </div>

            {!digestJobs ? (
                <div style={{
                    textAlign: 'center',
                    padding: 'var(--space-5)',
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: '8px',
                    border: '1px solid var(--border-subtle)'
                }}>
                    <h3 style={{ fontSize: '20px', marginBottom: 'var(--space-2)', fontFamily: 'var(--font-serif)' }}>Ready to generate?</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
                        We'll analyze {JOBS.length} jobs against your preferences to find the top 10 matches.
                    </p>
                    <Button onClick={generateDigest} disabled={loading} style={{ minWidth: '200px' }}>
                        {loading ? 'Analyzing...' : "Generate Today's 9AM Digest (Simulated)"}
                    </Button>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '12px' }}>
                        Demo Mode: Daily 9AM trigger simulated manually.
                    </div>
                </div>
            ) : (
                <>
                    {/* Action Bar */}
                    <div style={{ display: 'flex', gap: '12px', marginBottom: 'var(--space-3)' }}>
                        <Button variant="secondary" onClick={copyToClipboard} style={{ display: 'flex', gap: '8px' }}>
                            <Copy size={16} /> Copy to Clipboard
                        </Button>
                        <Button variant="secondary" onClick={createEmailDraft} style={{ display: 'flex', gap: '8px' }}>
                            <Send size={16} /> Create Email Draft
                        </Button>
                    </div>

                    {/* Email Layout Container */}
                    <div style={{
                        backgroundColor: 'var(--bg-primary)', // Email background
                        padding: 'var(--space-4)',
                        borderRadius: '8px',
                        border: '1px solid var(--border-subtle)'
                    }}>
                        <div style={{
                            backgroundColor: 'var(--bg-secondary)',
                            padding: 'var(--space-4)',
                            borderRadius: '4px',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                        }}>
                            <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '16px', marginBottom: '16px', textAlign: 'center' }}>
                                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', margin: '0 0 8px 0', color: 'var(--accent)' }}>
                                    Top 10 Jobs For You
                                </h2>
                                <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>9AM Digest • {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
                            </div>

                            {digestJobs.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-secondary)' }}>
                                    No matching roles found today based on your criteria.
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    {digestJobs.map((job, index) => (
                                        <div key={job.id} style={{
                                            paddingBottom: '16px',
                                            borderBottom: index < digestJobs.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        }}>
                                            <div>
                                                <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)' }}>{job.title}</div>
                                                <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                                                    <span style={{ fontWeight: 500 }}>{job.company}</span> • {job.location}
                                                </div>
                                                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                                                    {job.experience} • {job.mode}
                                                </div>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <div style={{
                                                    fontSize: '14px',
                                                    fontWeight: 700,
                                                    color: getScoreColor(job.matchScore),
                                                    marginBottom: '8px'
                                                }}>
                                                    {job.matchScore}% Match
                                                </div>
                                                <a
                                                    href={job.applyUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{
                                                        fontSize: '13px',
                                                        color: 'var(--accent)',
                                                        textDecoration: 'none',
                                                        fontWeight: 600
                                                    }}
                                                >
                                                    Apply →
                                                </a>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div style={{
                                borderTop: '1px solid var(--border-subtle)',
                                paddingTop: '16px',
                                marginTop: '16px',
                                textAlign: 'center',
                                fontSize: '12px',
                                color: 'var(--text-secondary)'
                            }}>
                                This digest was generated based on your preferences.
                            </div>
                        </div>

                        {/* Recent Updates Section */}
                        {recentUpdates.length > 0 && (
                            <div style={{
                                backgroundColor: 'var(--bg-secondary)',
                                padding: 'var(--space-4)',
                                borderRadius: '4px',
                                marginTop: '16px',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                            }}>
                                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', margin: '0 0 12px 0' }}>It happened recently...</h3>
                                {recentUpdates.map(job => (
                                    <div key={job.id} style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        fontSize: '13px',
                                        padding: '8px 0',
                                        borderBottom: '1px solid var(--border-subtle)'
                                    }}>
                                        <span>
                                            <strong>{job.title}</strong> at {job.company}
                                        </span>
                                        <span style={{
                                            fontWeight: 600,
                                            color: job.status === 'Selected' ? 'var(--color-success)' : job.status === 'Rejected' ? 'var(--accent)' : 'blue'
                                        }}>
                                            {job.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default Digest;
