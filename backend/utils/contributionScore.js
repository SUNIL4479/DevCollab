// Contribution score calculation utility
// Formula: (commits × 2) + (PRs × 3) + (tasks completed × 2)

export const calculateContributionScore = (stats) => {
    const { commits = 0, prsOpened = 0, tasksCompleted = 0 } = stats;
    return (commits * 2) + (prsOpened * 3) + (tasksCompleted * 2);
};

export const getContributionLevel = (score) => {
    if (score >= 100) return 'Expert';
    if (score >= 50) return 'Advanced';
    if (score >= 20) return 'Intermediate';
    if (score >= 5) return 'Beginner';
    return 'Newcomer';
};
