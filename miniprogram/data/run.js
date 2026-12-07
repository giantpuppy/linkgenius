const casts = [
  ['杨舒妍', '王浩楠'], ['陈恬', '史博伟'], ['陈玉婷', '胡楚浩']
]
const dates = [
  ['2026-12-24','19:30',0], ['2026-12-25','19:30',1],
  ['2026-12-26','14:30',2], ['2026-12-27','19:30',2],
  ['2026-12-31','19:30',0], ['2026-12-31','22:30',2],
  ['2027-01-01','19:30',1], ['2027-01-02','19:30',0],
  ['2027-01-03','14:30',1], ['2027-01-03','19:30',2]
]
const sessions = dates.map(([date,time,cast]) => ({
  id: 'last5-sh-westbund-' + date + '-' + time.replace(':',''),
  date, time, label: date.slice(5) + ' · ' + time, actors: casts[cast], cast: casts[cast].join(' / ')
}))
module.exports = { sessions, actors: [].concat(...casts), source:'https://huodong.com/event/detail/ejesab' }
module.exports.demo = {
  id: 'last5-sh-westbund', title: '过去五年', venue: '上海西岸大剧院 · 一方剧场',
  source: module.exports.source, sessions
}
