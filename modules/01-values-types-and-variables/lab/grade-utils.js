export function validateScore(score) {
  if (!Number.isFinite(score) || score < 0 || score > 100) {
    throw new Error('Score must be between 0 and 100.')
  }
  return score
}

export function average(scores) {
  if (!Array.isArray(scores) || scores.length === 0) return 0
  return scores.reduce((total, score) => total + validateScore(score), 0) / scores.length
}

export function gradeFromScore(score) {
  validateScore(score)
  if (score >= 70) return 'A'
  if (score >= 60) return 'B'
  if (score >= 50) return 'C'
  if (score >= 45) return 'D'
  if (score >= 40) return 'E'
  return 'F'
}

export function createIdGenerator(prefix = 'STU') {
  let next = 1
  return () => `${prefix}-${String(next++).padStart(4, '0')}`
}
