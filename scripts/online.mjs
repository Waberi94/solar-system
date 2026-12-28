import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import assert from 'node:assert/strict'
import { videos, stream } from '../src/data/videos.js'
const run = promisify(execFile)
const curl = process.platform === 'win32' ? 'curl.exe' : 'curl'
async function request(url, flags = []) {
  const { stdout } = await run(
    curl,
    [
      '-sSL',
      '--retry',
      '2',
      '--max-time',
      '40',
      ...flags,
      '-w',
      '\n%{response_code} %{content_type} %{url_effective}',
      url,
    ],
    { maxBuffer: 24 * 1024 * 1024 },
  )
  const pos = stdout.lastIndexOf('\n')
  const [, status, type, destination] = stdout.slice(pos + 1).match(/^(\d+) (.*?) (https?:.*)$/)
  return { status, type, destination, body: stdout.slice(0, pos) }
}
async function source(url) {
  const { status, type, destination, body } = await request(url)
  assert.equal(status, '200', url + ' returned ' + status)
  const final = new URL(destination)
  assert(
    final.pathname !== '/' && !/not-found|\/search\/|\/404/.test(final.pathname),
    url + ' redirected to ' + destination,
  )
  assert(
    ![
      '/solar-system/',
      '/missions/',
      '/mission/',
      '/news/',
      '/science/',
      '/planets/',
      '/home/',
    ].includes(final.pathname),
    'Generic destination ' + destination,
  )
  const title = body.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1].trim()
  if (!type.includes('pdf')) {
    assert(
      title && !/not found|^NASA( Science)?$|404 error|access denied|just a moment/i.test(title),
      url + ' generic page ' + title,
    )
  }
  return { destination, title: title || 'NASA Technical Reports Server PDF' }
}
async function movie(v) {
  const url = stream(v)
  if (!url.startsWith('https')) return
  const { status, type } = await request(url, ['-I'])
  assert(
    ['200', '206'].includes(status) && type.startsWith('video/mp4'),
    url + ' returned ' + status + ' ' + type,
  )
}
export async function online(urls) {
  const results = {},
    errors = []
  const jobs = [...urls].map((url) => async () => {
    results[url] = await source(url)
  })
  jobs.push(...Object.values(videos).map((v) => () => movie(v)))
  async function worker() {
    while (jobs.length) {
      try {
        await jobs.shift()()
      } catch (e) {
        errors.push(e.message)
      }
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker))
  if (errors.length) console.error(errors)
  return { results, errors }
}
