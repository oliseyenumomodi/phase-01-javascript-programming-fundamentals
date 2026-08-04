export function normaliseEmail(email) {
  if (typeof email !== 'string' || !email.includes('@')) {
    throw new Error('A valid email address is required.')
  }
  return email.trim().toLowerCase()
}

export function validateName(name) {
  if (typeof name !== 'string' || name.trim().length < 2) {
    throw new Error('Name must contain at least two characters.')
  }
  return name.trim()
}

export function validateScore(score) {
  if (!Number.isFinite(score) || score < 0 || score > 100) {
    throw new Error('Score must be between 0 and 100.')
  }
  return score
}
