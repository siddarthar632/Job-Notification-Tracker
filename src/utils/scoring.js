/**
 * Match Score Algorithm
 * 
 * Rules:
 * +25 if any roleKeyword appears in job.title (case-insensitive)
 * +15 if any roleKeyword appears in job.description
 * +15 if job.location matches preferredLocations
 * +10 if job.mode matches preferredMode
 * +10 if job.experience matches experienceLevel
 * +15 if overlap between job.skills and user.skills (any match)
 * +5 if postedDaysAgo <= 2
 * +5 if source is LinkedIn
 * 
 * Cap score at 100.
 */

export const calculateMatchScore = (job, prefs) => {
    if (!prefs) return 0;

    let score = 0;

    // normalize prefs
    const roles = prefs.roleKeywords ? prefs.roleKeywords.split(',').map(r => r.trim().toLowerCase()).filter(r => r) : [];
    const locations = prefs.preferredLocations || []; // Expecting array or string depending on implementation, handle both if needed. We'll use array from multi-select logic or just string check if simple.
    // For this implementing, let's assume preferredLocations is an array of strings.

    const modes = prefs.preferredMode || []; // Array: ['Remote', 'Hybrid', 'Onsite']
    const experience = prefs.experienceLevel || '';
    const userSkills = prefs.skills ? prefs.skills.split(',').map(s => s.trim().toLowerCase()).filter(s => s) : [];

    // 1. Role Keyword in Title (+25)
    if (roles.some(role => job.title.toLowerCase().includes(role))) {
        score += 25;
    }

    // 2. Role Keyword in Description (+15)
    if (roles.some(role => job.description.toLowerCase().includes(role))) {
        score += 15;
    }

    // 3. Location Match (+15)
    // Check if job.location is in user's preferred locations
    // Handle case where locations might be a specialized string or array.
    // Assuming preferredLocations is an array of strings for robust matching.
    if (locations.includes('All Locations') || locations.some(loc => job.location.includes(loc))) {
        score += 15;
    }

    // 4. Mode Match (+10)
    if (modes.includes(job.mode)) {
        score += 10;
    }

    // 5. Experience Match (+10)
    // Exact match string check
    if (experience === job.experience || experience === 'All Experience') {
        score += 10;
    }

    // 6. Skill Overlap (+15) - ANY match triggers points
    if (userSkills.some(uSkill => job.skills.some(jSkill => jSkill.toLowerCase().includes(uSkill)))) {
        score += 15;
    }

    // 7. Recency (+5)
    if (job.postedDaysAgo <= 2) {
        score += 5;
    }

    // 8. Source (+5)
    if (job.source === 'LinkedIn') {
        score += 5;
    }

    return Math.min(score, 100);
};

export const getScoreColor = (score) => {
    if (score >= 80) return '#2E7D32'; // Green
    if (score >= 60) return '#F57F17'; // Amber
    if (score >= 40) return '#555555'; // Neutral
    return '#9E9E9E'; // Grey
};
