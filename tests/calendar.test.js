const test = require('node:test')
const assert = require('node:assert/strict')
const {demo} = require('../miniprogram/data/run')
const {daysOf,shiftMonth} = require('../miniprogram/data/calendar')
test('星期一开头的月历处理跨年、闰年和同日多场', () => {
  assert.equal(shiftMonth('2026-12',1),'2027-01')
  assert.equal(shiftMonth('2027-01',-1),'2026-12')
  assert.equal(daysOf('2024-02',[]).at(-1).day,29)
  const days = daysOf('2026-12',demo.sessions)
  assert.equal(days[1].day,1)
  assert.equal(days.at(-1).marked,true)
})
test('从首页搜索、圈两场、跨年改一场并再次打开日历', async () => {
  let page
  const storage = new Map()
  global.Page = def => { page = {...def, data:{...def.data}, setData(patch){ Object.assign(this.data,patch) }} }
  global.wx = {getStorageSync:key=>storage.get(key),setStorageSync:(key,value)=>storage.set(key,value),
    cloud:{callFunction:async ()=>({result:{runs:[demo]}})}}
  require('../miniprogram/pages/schedule/schedule')
  const event = dataset => ({currentTarget:{dataset}})
  page.onLoad()
  await new Promise(resolve => setImmediate(resolve))
  page.browse()
  page.search({detail:{value:'过去'}})
  assert.equal(page.data.matches.length,1)
  page.open(event({run:demo.id}))
  const [first, other] = demo.sessions
  const target = demo.sessions[7]
  page.mark(event({id:first.id,status:'确定去'}))
  page.mark(event({id:other.id,status:'考虑中'}))
  page.close()
  page.open(event({run:demo.id,from:first.id}))
  page.mark(event({id:other.id}))
  assert.equal(page.data.replacing,first.id)
  page.mark(event({id:target.id}))
  page.onShow()
  assert.equal(page.data.month,'2027-01')
  assert.deepEqual(page.data.agenda.map(s=>s.id),[target.id])
  assert.deepEqual(storage.get('last5-sh-plans-v1').plans,{[other.id]:'考虑中',[target.id]:'确定去'})
  wx.cloud.callFunction = async () => { throw Error('offline') }
  await page.refresh()
  assert.match(page.data.origin,/上次同步/)
  assert.equal(page.data.agenda[0].cast,target.cast)
})
