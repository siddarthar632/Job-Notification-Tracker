import React from 'react';
import { MapPin, Briefcase, IndianRupee, Clock } from 'lucide-react';
import Button from './Button';

const JobCard = ({ job, onSave, onView, isSaved, status, onStatusChange }) => {
    const currentStatus = status || 'Not Applied';

    const getStatusColor = (s) => {
        switch (s) {
            case 'Applied': return '#E3F2FD'; // Light Blue
            case 'Selected': return '#E8F5E9'; // Light Green
            case 'Rejected': return '#FFEBEE'; // Light Red
            default: return 'transparent';
        }
    };

    const getStatusBorder = (s) => {
        switch (s) {
            case 'Applied': return '1px solid #2196F3';
            case 'Selected': return '1px solid #4CAF50';
            case 'Rejected': return '1px solid #F44336';
            default: return '1px solid var(--border-subtle)';
        }
    };

    return (
        <div style={{
            backgroundColor: '#FFFFFF',
            border: getStatusBorder(currentStatus),
            borderRadius: '8px',
            padding: 'var(--space-3)',
            transition: 'transform var(--transition-fast), box-shadow var(--transition-fast)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-2)',
            height: '100%',
            position: 'relative'
        }}
            className="job-card"
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
            }}
        >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h3 style={{
                        fontSize: '18px',
                        fontWeight: 700,
                        fontFamily: 'var(--font-sans)',
                        marginBottom: '4px'
                    }}>
                        {job.title}
                    </h3>
                    <div style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 500 }}>
                        {job.company}
                    </div>
                </div>
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: '4px'
                }}>
                    {job.matchScore > 0 && (
                        <div style={{
                            fontSize: '12px',
                            fontWeight: 700,
                            color: '#FFF',
                            backgroundColor:
                                job.matchScore >= 80 ? '#2E7D32' :
                                    job.matchScore >= 60 ? '#F57F17' :
                                        job.matchScore >= 40 ? '#555555' :
                                            '#9E9E9E',
                            padding: '2px 8px',
                            borderRadius: '12px'
                        }}>
                            {job.matchScore}% Match
                        </div>
                    )}
                    <div style={{
                        fontSize: '12px',
                        color: '#888',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                    }}>
                        <Clock size={12} />
                        {job.postedDaysAgo === 0 ? 'Today' : `${job.postedDaysAgo}d ago`}
                    </div>
                </div>
            </div>

            {/* Badges */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '8px 0' }}>
                <Badge icon={<MapPin size={12} />} text={`${job.location} · ${job.mode}`} />
                <Badge icon={<IndianRupee size={12} />} text={job.salaryRange} />
                <Badge icon={<Briefcase size={12} />} text={job.experience} />
                <span style={{
                    fontSize: '11px',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    backgroundColor: '#F0F0F0',
                    color: '#555',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                    letterSpacing: '0.5px'
                }}>
                    {job.source}
                </span>
            </div>

            {/* Spacer to push footer down */}
            <div style={{ flex: 1 }}></div>

            {/* Actions & Status */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--space-2)' }}>
                {/* Status Selector */}
                <div style={{ position: 'relative' }} onClick={(e) => e.stopPropagation()}>
                    <select
                        value={currentStatus}
                        onChange={(e) => onStatusChange && onStatusChange(job.id, e.target.value)}
                        style={{
                            padding: '6px 10px',
                            borderRadius: '4px',
                            border: '1px solid #CCC',
                            fontSize: '12px',
                            backgroundColor: getStatusColor(currentStatus),
                            fontWeight: 600,
                            cursor: 'pointer',
                            outline: 'none',
                            maxWidth: '100px'
                        }}
                    >
                        <option value="Not Applied">Not Applied</option>
                        <option value="Applied">Applied</option>
                        <option value="Selected">Selected</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                    <Button
                        variant="secondary"
                        style={{ fontSize: '12px', padding: '6px 10px' }}
                        onClick={() => onView(job)}
                    >
                        View
                    </Button>
                    <Button
                        variant={isSaved ? "primary" : "secondary"}
                        style={{
                            fontSize: '12px',
                            padding: '6px 10px',
                            backgroundColor: isSaved ? '#333' : 'transparent',
                            borderColor: isSaved ? '#333' : 'var(--border-subtle)'
                        }}
                        onClick={() => onSave(job.id)}
                    >
                        {isSaved ? 'Saved' : 'Save'}
                    </Button>
                    <Button
                        variant="primary"
                        style={{ fontSize: '12px', padding: '6px 10px' }}
                        onClick={() => window.open(job.applyUrl, '_blank')}
                    >
                        Apply
                    </Button>
                </div>
            </div>
        </div>
    );
};

const Badge = ({ icon, text }) => (
    <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        fontSize: '12px',
        color: 'var(--text-secondary)',
        backgroundColor: '#FAFAFA',
        border: '1px solid #EEE',
        padding: '4px 8px',
        borderRadius: '4px'
    }}>
        {icon}
        <span>{text}</span>
    </div>
);

export default JobCard;
