// placeholder data structure reflecting user request
// include weights for various quality metrics
export const METRIC_WEIGHTS = {
  jobMatchQuality: 0.30, // 30%
  jdSkillAlignment: 0.25, // 25%
  resumeATS: 0.25,        // 25%
  applicationProgress: 0.10, // 10%
  practiceCompletion: 0.10   // 10%
};

export const userData = {
  preferences: {},
  resumeData: {},
  jobMatches: [],
  applications: [],
  jdAnalyses: [],
  readinessScore: 0,
  lastActivity: null,
};

// simple aggregator stub
export function computeReadiness(metrics) {
  // metrics: { jobMatchQuality, jdSkillAlignment, resumeATS, applicationProgress, practiceCompletion }
  let score = 0;
  score += (metrics.jobMatchQuality || 0) * METRIC_WEIGHTS.jobMatchQuality;
  score += (metrics.jdSkillAlignment || 0) * METRIC_WEIGHTS.jdSkillAlignment;
  score += (metrics.resumeATS || 0) * METRIC_WEIGHTS.resumeATS;
  score += (metrics.applicationProgress || 0) * METRIC_WEIGHTS.applicationProgress;
  score += (metrics.practiceCompletion || 0) * METRIC_WEIGHTS.practiceCompletion;
  return score;
}
