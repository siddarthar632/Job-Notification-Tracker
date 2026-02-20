import React, { useState, useEffect } from 'react';
import { JOBS } from '../data/jobs';
import JobCard from '../components/JobCard';
import FilterBar from '../components/FilterBar';
import JobModal from '../components/JobModal';
import { calculateMatchScore } from '../utils/scoring';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [filteredJobs, setFilteredJobs] = useState([]);
    const [filters, setFilters] = useState({
        search: '',
        location: 'All Locations',
        mode: 'All Modes',
        experience: 'All Experience',
        source: 'All Sources',
        status: 'All Status',
        sortBy: 'Latest'
    });
    const [showMatchesOnly, setShowMatchesOnly] = useState(false);
    const [preferences, setPreferences] = useState(null);
    const [selectedJob, setSelectedJob] = useState(null);
    const [savedJobIds, setSavedJobIds] = useState([]);
    const [jobStatuses, setJobStatuses] = useState({});

    // Load preferences, saved jobs & statuses
    useEffect(() => {
        const storedPrefs = JSON.parse(localStorage.getItem('jobTrackerPreferences'));
        setPreferences(storedPrefs);

        const storedSaved = JSON.parse(localStorage.getItem('savedJobs')) || [];
        setSavedJobIds(storedSaved);

        const storedStatuses = JSON.parse(localStorage.getItem('jobTrackerStatus')) || {};
        setJobStatuses(storedStatuses);

        // Initial Processing of Jobs with Scores
        const jobsWithScores = JOBS.map(job => ({
            ...job,
            matchScore: storedPrefs ? calculateMatchScore(job, storedPrefs) : 0
        }));
        setJobs(jobsWithScores);
    }, []);

    // Filter & Sort Logic
    useEffect(() => {
        let result = [...jobs];

        // 1. Standard Filters
        if (filters.search) {
            const term = filters.search.toLowerCase();
            result = result.filter(j =>
                j.title.toLowerCase().includes(term) ||
                j.company.toLowerCase().includes(term)
            );
        }

        if (filters.location !== 'All Locations') {
            result = result.filter(j => j.location.includes(filters.location) || (filters.location === 'Remote' && j.mode === 'Remote'));
        }

        if (filters.mode !== 'All Modes') {
            result = result.filter(j => j.mode === filters.mode);
        }

        if (filters.experience !== 'All Experience') {
            if (filters.experience === 'Fresher') result = result.filter(j => j.experience === 'Fresher');
            else if (filters.experience === '0-1') result = result.filter(j => j.experience === '0-1');
            else if (filters.experience === '1-3') result = result.filter(j => j.experience === '1-3');
            else if (filters.experience === '3-5') result = result.filter(j => j.experience === '3-5');
        }

        if (filters.source !== 'All Sources') {
            result = result.filter(j => j.source === filters.source);
        }

        // 2. Status Filter
        if (filters.status !== 'All Status') {
            if (filters.status === 'Not Applied') {
                result = result.filter(j => !jobStatuses[j.id] || jobStatuses[j.id].status === 'Not Applied');
            } else {
                result = result.filter(j => jobStatuses[j.id] && jobStatuses[j.id].status === filters.status);
            }
        }

        // 3. "Show Matches Only" Toggle
        if (showMatchesOnly && preferences) {
            const threshold = preferences.minMatchScore || 40;
            result = result.filter(j => j.matchScore >= threshold);
        }

        // 4. Sorting
        if (filters.sortBy === 'Latest') {
            result.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
        } else if (filters.sortBy === 'Match Score') {
            result.sort((a, b) => b.matchScore - a.matchScore);
        }

        setFilteredJobs(result);
    }, [filters, jobs, showMatchesOnly, preferences, jobStatuses]);

    // Handlers
    const toggleSave = (id) => {
        let newSaved;
        if (savedJobIds.includes(id)) {
            newSaved = savedJobIds.filter(sid => sid !== id);
        } else {
            newSaved = [...savedJobIds, id];
        }
        setSavedJobIds(newSaved);
        localStorage.setItem('savedJobs', JSON.stringify(newSaved));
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                <h1 style={{ fontFamily: 'var(--font-serif)', margin: 0 }}>Discover Jobs</h1>
                {!preferences && (
                    <Link to="/settings" style={{ fontSize: '14px', color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>
                        Set Preferences to enable matching →
                    </Link>
                )}
            </div>

            <FilterBar
                filters={filters}
                onFilterChange={setFilters}
                showMatchesOnly={showMatchesOnly}
                setShowMatchesOnly={setShowMatchesOnly}
                hasPreferences={!!preferences}
            />

            <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: 'var(--space-3)' }}>
                Showing {filteredJobs.length} jobs
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: 'var(--space-3)'
            }}>
                {filteredJobs.map(job => (
                    <JobCard
                        key={job.id}
                        job={job}
                        isSaved={savedJobIds.includes(job.id)}
                        status={jobStatuses[job.id]?.status}
                        onSave={toggleSave}
                        onView={setSelectedJob}
                        onStatusChange={handleStatusChange}
                    />
                ))}
            </div>

            {filteredJobs.length === 0 && (
                <div style={{ textAlign: 'center', padding: 'var(--space-5)', color: 'var(--text-secondary)' }}>
                    {showMatchesOnly
                        ? "No roles match your criteria or fall above your threshold. Try adjusting your settings."
                        : "No jobs found matching your filters."}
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

export default Dashboard;
