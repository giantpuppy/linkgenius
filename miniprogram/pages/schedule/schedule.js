const {demo} = require('../../data/run')
const plans = require('../../data/plans')
const {monthOf, shiftMonth, daysOf, entriesFor} = require('../../data/calendar')
const cacheKey = 'linkgenius-catalog-v1'

Page({
  data: {week: ['一','二','三','四','五','六','日'], month: '', day: '', query: '', openId: '', replacing: '', browsing: false},
  onLoad() {
    const cached = wx.getStorageSync(cacheKey)
    this.runs = Array.isArray(cached) ? cached : [demo]
    this.setData({month: monthOf(new Date()), origin: cached ? '上次同步的排期' : '内置排期'})
    this.refresh()
  },
  onShow() { this.render() },
  async refresh() {
    if (this.loading) return
    this.loading = true
    try {
      const response = await wx.cloud.callFunction({name: 'catalog'})
      if (!Array.isArray(response.result.runs)) throw new Error('排期格式异常')
      this.runs = response.result.runs
      wx.setStorageSync(cacheKey, this.runs)
      this.setData({origin: '排期已同步'})
    } catch (_) {
      this.setData({origin: wx.getStorageSync(cacheKey) ? '未连上数据库 · 显示上次同步的排期' : '未连上数据库 · 显示内置排期'})
    } finally {
      this.loading = false
      this.render()
    }
  },
  render() {
    if (!this.runs) return
    const state = plans.load()
    const {month, day, query, openId} = this.data
    const entries = entriesFor(this.runs, state)
    const run = this.runs.find(r => r.id === openId)
    this.setData({
      days: daysOf(month, entries),
      agenda: entries.filter(s => day ? s.date === day : s.date.startsWith(month)),
      matches: this.runs.filter(r => (r.title + r.venue).includes(query.trim())).map(r => ({id:r.id,title:r.title,venue:r.venue})),
      run: run ? {...run, sessions: run.sessions.map(s => ({...s, status:state.plans[s.id] || ''}))} : null
    })
  },
  monthStep(e) { this.setData({month: shiftMonth(this.data.month, Number(e.currentTarget.dataset.step)), day:''}); this.render() },
  pickDay(e) {
    const day = e.currentTarget.dataset.date
    this.setData({day: this.data.day === day ? '' : day})
    this.render()
  },
  browse() { this.setData({browsing:true, openId:'', replacing:'', query:''}); this.render() },
  search(e) { this.setData({query:e.detail.value}); this.render() },
  open(e) {
    this.setData({openId:e.currentTarget.dataset.run, replacing:e.currentTarget.dataset.from || '', browsing:false})
    this.render()
  },
  close() { this.setData({openId:'', replacing:'', browsing:false}); this.render() },
  mark(e) {
    const {id, status} = e.currentTarget.dataset
    const session = this.data.run.sessions.find(s => s.id === id)
    const state = plans.load()
    const from = this.data.replacing
    if (from && from !== id && state.plans[id]) return
    plans.save(plans.select(state, id, from ? state.plans[from] : status, from))
    this.setData({month:session.date.slice(0,7), day:session.date, replacing:'', openId:from ? '' : this.data.openId})
    this.render()
  },
  remove(e) {
    const state = plans.load()
    delete state.plans[e.currentTarget.dataset.id]
    plans.save(state)
    this.render()
  },
  source() { wx.setClipboardData({data:this.data.run.source}) }
})
