const pad = n => String(n).padStart(2, '0')
function monthOf(date) {
  return date.getFullYear() + '-' + pad(date.getMonth() + 1)
}
function shiftMonth(month, offset) {
  const [year, number] = month.split('-').map(Number)
  return monthOf(new Date(year, number - 1 + offset, 1))
}
function daysOf(month, entries) {
  const [year, number] = month.split('-').map(Number)
  const offset = (new Date(year, number - 1, 1).getDay() + 6) % 7
  const count = new Date(year, number, 0).getDate()
  const dates = new Set(entries.map(entry => entry.date))
  return Array.from({length: offset + count}, (_, i) => {
    const day = i - offset + 1
    const date = month + '-' + pad(day)
    return day < 1 ? {id: 'blank' + i} : {id: date, day, marked: dates.has(date)}
  })
}
function entriesFor(runs, state) {
  const entries = []
  for (const run of runs) {
    for (const session of run.sessions) {
      if (state.plans[session.id]) entries.push({...session, runId: run.id, title: run.title, status: state.plans[session.id]})
    }
  }
  return entries.sort((a,b) => (a.date + a.time).localeCompare(b.date + b.time))
}
module.exports = {monthOf, shiftMonth, daysOf, entriesFor}
