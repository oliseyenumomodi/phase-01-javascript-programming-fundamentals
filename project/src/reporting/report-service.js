export function buildSummary(students) {
  const studentCount = students.length
  const courseRegistrations = students.reduce(
    (total, student) => total + student.courses.length,
    0
  )

  const scoredCourses = students.flatMap((student) =>
    student.courses.filter((course) => Number.isFinite(course.score))
  )

  const overallAverage = scoredCourses.length === 0
    ? 0
    : scoredCourses.reduce((total, course) => total + course.score, 0) / scoredCourses.length

  return { studentCount, courseRegistrations, overallAverage }
}
