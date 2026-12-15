// Checks every video in src/videos.js still exists and allows embedding.
// Run from the project folder:  node tools/verify-videos.js
// Exits with code 1 and lists any video that has gone, so it can be replaced.
const { videos, channels } = require('../src/videos.js')

const PARALLEL = 5

async function check(video) {
  try {
    const res = await fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + video.id), { signal: AbortSignal.timeout(15000) })
    if (!res.ok) return `HTTP ${res.status}`
    const info = await res.json()
    return info.author_name.trim().toLowerCase() === video.ch.toLowerCase() ? null : `now by ${info.author_name}`
  } catch (error) {
    return `could not check (${error.message})`
  }
}

async function main() {
  const queue = [...videos]
  const problems = []
  await Promise.all(Array.from({ length: PARALLEL }, async () => {
    while (queue.length) {
      const video = queue.shift()
      const problem = await check(video)
      if (problem) problems.push(`${video.id}  ${video.topic}  ${video.title}  [${problem}]`)
    }
  }))
  console.log(`${videos.length} videos from ${Object.keys(channels).length} channels checked.`)
  if (problems.length) {
    console.log(`${problems.length} need attention:\n` + problems.join('\n'))
    process.exit(1)
  }
  console.log('All videos exist and allow embedding.')
}

main()
