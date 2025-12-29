import { Hono } from 'hono'
import ai from './routes/ai.js'
import { initDB } from './db.js'

const app = new Hono()

let dbReady = false

// Lazy init DB (AMAN di serverless)
app.use('*', async (c, next) => {
  if (!dbReady) {
    await initDB()
    dbReady = true
  }
  await next()
})

// API routes
app.route('/api', ai)

export default app

const bgm = document.getElementById("bgm")
const progress = document.getElementById("progress")
const volume = document.getElementById("volume")
const playBtn = document.getElementById("playBtn")

bgm.volume = 0.5
volume.value = 0.5

function togglePlay() {
  if (bgm.paused) {
    bgm.play()
    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>'
  } else {
    bgm.pause()
    playBtn.innerHTML = '<i class="fa-solid fa-play"></i>'
  }
}

bgm.addEventListener("timeupdate", () => {
  if (!isNaN(bgm.duration)) {
    progress.max = bgm.duration
    progress.value = bgm.currentTime
  }
})

progress.addEventListener("input", () => {
  bgm.currentTime = progress.value
})

volume.addEventListener("input", () => {
  bgm.volume = volume.value
})

/***********************
 * DUMMY BUTTON
 ***********************/
function prev() {}
function next() {}
function toggleLoop() {
  bgm.loop = !bgm.loop
}
function lockPlayer() {}
