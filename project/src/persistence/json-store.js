import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

export async function saveStudents(path, students) {
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, JSON.stringify(students, null, 2), 'utf8')
}

export async function loadStudents(path) {
  try {
    return JSON.parse(await readFile(path, 'utf8'))
  } catch (error) {
    if (error.code === 'ENOENT') return []
    throw new Error(`Unable to load student data: ${error.message}`)
  }
}
