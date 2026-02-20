import React from 'react';
import { X, MapPin, Building, IndianRupee, Briefcase } from 'lucide-react';
import Button from './Button';

const JobModal = ({ job, isOpen, onClose }) => {
    if (!isOpen || !job) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(2px)'
        }}
            onClick={onClose}
        >
            <div style={{
                backgroundColor: '#FFF',
                width: '90%',
                maxWidth: '600px',
                maxHeight: '90vh',
                borderRadius: '8px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                padding: 'var(--space-4)',
                position: 'relative',
                overflowY: 'auto'
            }}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '16px',
                        right: '16px',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#888'
                    }}
                >
                    <X size={24} />
                </button>

                <h2 style={{ fontSize: '28px', fontFamily: 'var(--font-serif)', marginBottom: '4px' }}>
                    {job.title}
                </h2>
                <div style={{ fontSize: '18px', color: 'var(--text-secondary)', marginBottom: 'var(--space-3)' }}>
                    {job.company}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: 'var(--space-4)' }}>
                    <ModalDetail icon={<MapPin />} label="Location" value={`${job.location} (${job.mode})`} />
                    <ModalDetail icon={<IndianRupee />} label="Salary" value={job.salaryRange} />
                    <ModalDetail icon={<Briefcase />} label="Experience" value={job.experience} />
                    <ModalDetail icon={<Building />} label="Source" value={job.source} />
                </div>

                <div style={{ marginBottom: 'var(--space-4)' }}>
                    <h4 style={{ fontSize: '16px', marginBottom: '8px' }}>About the Role</h4>
                    <p style={{ lineHeight: 1.6, color: '#444' }}>
                        {job.description}
                    </p>
                </div>

                <div style={{ marginBottom: 'var(--space-4)' }}>
                    <h4 style={{ fontSize: '16px', marginBottom: '8px' }}>Skills</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {job.skills.map(skill => (
                            <span key={skill} style={{
                                backgroundColor: '#F7F6F3',
                                padding: '4px 12px',
                                borderRadius: '16px',
                                fontSize: '14px',
                                border: '1px solid #E0E0E0'
                            }}>
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                <Button
                    variant="primary"
                    style={{ width: '100%', padding: '16px', fontSize: '18px' }}
                    onClick={() => window.open(job.applyUrl, '_blank')}
                >
                    Apply Now on {job.source}
                </Button>

            </div>
        </div>
    );
};

const ModalDetail = ({ icon, label, value }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ color: 'var(--text-secondary)' }}>{icon}</div>
        <div>
            <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase' }}>{label}</div>
            <div style={{ fontWeight: 500 }}>{value}</div>
        </div>
    </div>
);

export default JobModal;
