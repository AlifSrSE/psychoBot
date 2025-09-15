import { AssessmentSession, RedFlag, AnalyticsData } from '../types';

export const calculateAnalytics = (
  sessions: AssessmentSession[],
  redFlags: RedFlag[]
): AnalyticsData => {
  const completedSessions = sessions.filter(s => s.status === 'completed');
  const totalSessions = sessions.length;
  
  const completionRate = totalSessions > 0 ? (completedSessions.length / totalSessions) * 100 : 0;
  const averageScore = completedSessions.length > 0 
    ? completedSessions.reduce((sum, session) => sum + (session.score || 0), 0) / completedSessions.length
    : 0;

  // Category breakdown
  const categoryBreakdown: Record<string, number> = {};
  sessions.forEach(session => {
    // This would need to be mapped from assessmentId to category in a real implementation
    const category = 'personality'; // Placeholder
    categoryBreakdown[category] = (categoryBreakdown[category] || 0) + 1;
  });

  // Trends data (last 7 days)
  const trendsData = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    
    const dayStart = new Date(date);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(date);
    dayEnd.setHours(23, 59, 59, 999);
    
    const daySessions = sessions.filter(s => {
      const sessionDate = new Date(s.startedAt);
      return sessionDate >= dayStart && sessionDate <= dayEnd;
    });
    
    const dayCompleted = daySessions.filter(s => s.status === 'completed');
    const avgScore = dayCompleted.length > 0
      ? dayCompleted.reduce((sum, s) => sum + (s.score || 0), 0) / dayCompleted.length
      : 0;

    return {
      date: date.toISOString().split('T')[0],
      count: daySessions.length,
      score: Math.round(avgScore),
    };
  });

  return {
    totalAssessments: totalSessions,
    completionRate: Math.round(completionRate * 100) / 100,
    averageScore: Math.round(averageScore * 100) / 100,
    redFlagCount: redFlags.length,
    categoryBreakdown,
    trendsData,
  };
};

export const exportToCSV = (data: any[], filename: string) => {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        // Escape commas and quotes
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      }).join(',')
    )
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const generateAssessmentReport = (session: AssessmentSession): string => {
  const report = `
PSYCHOMETRIC ASSESSMENT REPORT
==============================

Session ID: ${session.id}
Assessment ID: ${session.assessmentId}
User ID: ${session.userId}
Status: ${session.status}
Started: ${new Date(session.startedAt).toLocaleString()}
${session.completedAt ? `Completed: ${new Date(session.completedAt).toLocaleString()}` : ''}

RESULTS
-------
Overall Score: ${session.score || 'N/A'}
${session.interpretation ? `Interpretation: ${session.interpretation}` : ''}

RESPONSES
---------
${session.responses?.map((response, index) => 
  `Q${index + 1}: ${response.answer} (Response time: ${response.responseTime}ms)`
).join('\n') || 'No responses recorded'}

RED FLAGS
---------
${session.redFlags?.length ? 
  session.redFlags.map(flag => 
    `- ${flag.category.toUpperCase()}: ${flag.message} (Severity: ${flag.severity})`
  ).join('\n') : 'No red flags detected'}

RECOMMENDATIONS
---------------
${session.redFlags?.some(f => f.severity >= 4) ? 
  '⚠️  IMMEDIATE ATTENTION REQUIRED - High-risk indicators detected' : 
  'Continue monitoring and consider follow-up assessments'}

Generated on: ${new Date().toLocaleString()}
  `.trim();

  return report;
};