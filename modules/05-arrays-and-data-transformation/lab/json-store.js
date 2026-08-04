import { readFile, writeFile } from 'node:fs/promises'

export async function saveJson(path, data) {
  await writeFile(path, JSON.stringify(data, null, 2), 'utf8')
}

export async function loadJson(path) {
  try {
    return JSON.parse(await readFile(path, 'utf8'))
  } catch (error) {
    if (error.code === 'ENOENT') return []
    throw new Error(`Unable to load JSON data: ${error.message}`)
  }
}
