const FOCUS_TIME = 25 * 60
const BREAK_TIME = 5 * 60

const MODE = { FOCUS: 'focus', BREAK: 'break' }
const BTN = { START: '开始', PAUSE: '暂停', RESUME: '继续' }

let timeLeft = FOCUS_TIME
let timerId = null
let mode = MODE.FOCUS

const timerEl = document.getElementById('timer')
const modeLabel = document.getElementById('mode-label')
const startBtn = document.getElementById('start-btn')
const resetBtn = document.getElementById('reset-btn')

function formatTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0')
  const s = String(seconds % 60).padStart(2, '0')
  return `${m}:${s}`
}

function updateDisplay() {
  timerEl.textContent = formatTime(timeLeft)
}

function stopTimer(buttonText) {
  clearInterval(timerId)
  timerId = null
  if (buttonText !== undefined) startBtn.textContent = buttonText
}

function applyModeUI(m) {
  const isFocus = m === MODE.FOCUS
  timerEl.className = `timer ${m}`
  modeLabel.className = `mode-label ${m}`
  modeLabel.textContent = isFocus ? '专注' : '休息'
  startBtn.className = `btn btn-primary${isFocus ? '' : ' break-mode'}`
}

function switchMode() {
  mode = mode === MODE.FOCUS ? MODE.BREAK : MODE.FOCUS
  timeLeft = mode === MODE.FOCUS ? FOCUS_TIME : BREAK_TIME
  applyModeUI(mode)
  updateDisplay()
}

function tick() {
  timeLeft--
  if (timeLeft <= 0) {
    stopTimer(BTN.START)
    window.electronAPI?.notify(mode)
    switchMode()
  } else {
    updateDisplay()
  }
}

function startTimer() {
  if (timerId !== null) {
    stopTimer(BTN.RESUME)
    return
  }
  if (timeLeft <= 0) {
    switchMode()
  }
  startBtn.textContent = BTN.PAUSE
  timerId = setInterval(tick, 1000)
}

function resetTimer() {
  stopTimer()
  mode = MODE.FOCUS
  timeLeft = FOCUS_TIME
  applyModeUI(MODE.FOCUS)
  updateDisplay()
  startBtn.textContent = BTN.START
}

applyModeUI(MODE.FOCUS)
updateDisplay()

startBtn.addEventListener('click', startTimer)
resetBtn.addEventListener('click', resetTimer)
