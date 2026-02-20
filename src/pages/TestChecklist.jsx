import React, { useState, useEffect } from 'react';
import { CheckSquare, Square, AlertTriangle, Ship } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const TEST_ITEMS = [
    { id: 1, label: 'Preferences persist after refresh' },
    { id: 2, label: 'Match score calculates correctly' },
    { id: 3, label: '"Show only matches" toggle works' },
    { id: 4, label: 'Save job persists after refresh' },
    { id: 5, label: 'Apply opens in new tab' },
    { id: 6, label: 'Status update persists after refresh' },
    { id: 7, label: 'Status filter works correctly' },
    { id: 8, label: 'Digest generates top 10 by score' },
    { id: 9, label: 'Digest persists for the day' },
    { id: 10, label: 'No console errors on main pages' }
];

const TestChecklist = () => {
    const [checkedItems, setCheckedItems] = useState({});

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('jobTrackerTestStatus')) || {};
        setCheckedItems(stored);
    }, []);

    const toggleItem = (id) => {
        const updated = { ...checkedItems, [id]: !checkedItems[id] };
        setCheckedItems(updated);
        localStorage.setItem('jobTrackerTestStatus', JSON.stringify(updated));
    };

    const handleReset = () => {
        if (window.confirm('Are you sure you want to reset all test progress?')) {
            setCheckedItems({});
            localStorage.removeItem('jobTrackerTestStatus');
        }
    };

    const checkedCount = Object.values(checkedItems).filter(Boolean).length;
    const isComplete = checkedCount === TEST_ITEMS.length;

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', paddingTop: 'var(--space-4)' }}>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-4)' }}>
                <h1 style={{ fontFamily: 'var(--font-serif)', marginBottom: '8px' }}>Pre-Flight Checklist</h1>
                <p style={{ color: 'var(--text-secondary)' }}>
                    Verify all systems before enabling the shipping route.
                </p>
            </div>

            {/* Progress Card */}
            <div style={{
                backgroundColor: '#FFF',
                borderRadius: '8px',
                padding: 'var(--space-4)',
                border: '1px solid var(--border-subtle)',
                marginBottom: 'var(--space-4)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div>
                    <div style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>TESTS PASSED</div>
                    <div style={{ fontSize: '32px', fontWeight: 700, color: isComplete ? 'var(--color-success)' : '#333' }}>
                        {checkedCount} <span style={{ fontSize: '18px', color: '#999' }}>/ {TEST_ITEMS.length}</span>
                    </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                    {!isComplete && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#F57F17', fontSize: '14px', fontWeight: 600 }}>
                            <AlertTriangle size={16} />
                            Resolve all issues before shipping.
                        </div>
                    )}
                    {isComplete && (
                        <Link to="/jt/08-ship">
                            <Button variant="primary" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                <Ship size={16} /> Ready to Ship
                            </Button>
                        </Link>
                    )}
                </div>
            </div>

            {/* Checklist */}
            <div style={{ backgroundColor: '#FFF', borderRadius: '8px', border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
                {TEST_ITEMS.map(item => (
                    <div
                        key={item.id}
                        onClick={() => toggleItem(item.id)}
                        style={{
                            padding: '16px 20px',
                            borderBottom: '1px solid #EEE',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '16px',
                            cursor: 'pointer',
                            transition: 'background-color 0.1s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FAFAFA'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#FFF'}
                    >
                        <div style={{ color: checkedItems[item.id] ? 'var(--color-success)' : '#CCC' }}>
                            {checkedItems[item.id] ? <CheckSquare size={24} /> : <Square size={24} />}
                        </div>
                        <span style={{
                            fontSize: '16px',
                            flex: 1,
                            textDecoration: checkedItems[item.id] ? 'line-through' : 'none',
                            color: checkedItems[item.id] ? '#999' : '#333'
                        }}>
                            {item.label}
                        </span>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: 'var(--space-3)', textAlign: 'center' }}>
                <Button variant="secondary" onClick={handleReset} style={{ fontSize: '12px', color: '#888' }}>
                    Reset Test Status
                </Button>
            </div>
        </div>
    );
};

export default TestChecklist;
