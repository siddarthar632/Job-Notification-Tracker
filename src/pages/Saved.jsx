import React, { useState, useEffect } from 'react';
import { Bookmark } from 'lucide-react';
import { JOBS } from '../data/jobs';
import JobCard from '../components/JobCard';
import JobModal from '../components/JobModal';

const Saved = () => {
    const [savedJobs, setSavedJobs] = useState([]);
    const [savedJobIds, setSavedJobIds] = useState([]);
    const [selectedJob, setSelectedJob] = useState(null);
    const [jobStatuses, setJobStatuses] = useState({});

    useEffect(() => {
        const storedIds = JSON.parse(localStorage.getItem('savedJobs')) || [];
        setSavedJobIds(storedIds);

        const storedStatuses = JSON.parse(localStorage.getItem('jobTrackerStatus')) || {};
        setJobStatuses(storedStatuses);

        // Filter the full dataset to find the saved jobs object
        const saved = JOBS.filter(job => storedIds.includes(job.id));
        setSavedJobs(saved);
    }, []);

    const toggleSave = (id) => {
        // This will essentially Unsave in this context
        const newSavedIds = savedJobIds.filter(sid => sid !== id);
        setSavedJobIds(newSavedIds);
        localStorage.setItem('savedJobs', JSON.stringify(newSavedIds));

        // Update view instantly
        setSavedJobs(savedJobs.filter(job => job.id !== id));
    };

    const handleStatusChange = (id, newStatus) => {
        const updatedStatuses = {
            ...jobStatuses,
            [id]: { status: newStatus, date: new Date().toISOString() }
        };
        setJobStatuses(updatedStatuses);
        localStorage.setItem('jobTrackerStatus', JSON.stringify(updatedStatuses));
    };

    return (
        <div style={{ paddingTop: 'var(--space-4)' }}>
            <h1 style={{ marginBottom: 'var(--space-3)', fontFamily: 'var(--font-serif)' }}>
                Saved Jobs
            </h1>

            {savedJobs.length > 0 ? (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: 'var(--space-3)'
                }}>
                    {savedJobs.map(job => (
                        <JobCard
                            key={job.id}
                            job={job}
                            isSaved={true}
                            status={jobStatuses[job.id]?.status}
                            onSave={toggleSave}
                            onView={setSelectedJob}
                            onStatusChange={handleStatusChange}
                        />
                    ))}
                </div>
            ) : (
                <div style={{
                    paddingTop: 'var(--space-4)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '40vh',
                    textAlign: 'center'
                }}>
                    <div style={{
                        backgroundColor: '#EAEAEA',
                        padding: 'var(--space-3)',
                        borderRadius: '50%',
                        marginBottom: 'var(--space-3)',
                        color: 'var(--text-secondary)'
                    }}>
                        <Bookmark size={48} />
                    </div>
                    <h2 style={{
                        fontSize: '24px',
                        marginBottom: 'var(--space-2)',
                        fontFamily: 'var(--font-serif)'
                    }}>
                        No saved jobs
                    </h2>
                    <p style={{
                        color: 'var(--text-secondary)',
                        maxWidth: '400px'
                    }}>
                        Jobs you bookmark will appear here for easy access.
                    </p>
                </div>
            )}

            <JobModal
                job={selectedJob}
                isOpen={!!selectedJob}
                onClose={() => setSelectedJob(null)}
            />
        </div>
    );
};

export default Saved;
