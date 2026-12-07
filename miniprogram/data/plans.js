const { sessions } = require('./run')
const key = 'last5-sh-plans-v1'
function load() {
  return Object.assign({saved:false, paused:false, filters:[], plans:{}}, wx.getStorageSync(key) || {})
}
function save(state) { wx.setStorageSync(key,state) }
function list(state, replacing) {
  return sessions.filter(s => s.id !== replacing && state.filters.every(a=>s.actors.includes(a)))
}
function select(state, id, status, replacing) {
  const plans = Object.assign({},state.plans)
  if (replacing) delete plans[replacing]
  plans[id] = status
  return Object.assign({},state,{plans,saved:true,paused:false})
}
module.exports = {load,save,list,select}
