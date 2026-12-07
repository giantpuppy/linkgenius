const test=require('node:test')
const assert=require('node:assert/strict')
const {sessions}=require('../miniprogram/data/run')
const {select,list}=require('../miniprogram/data/plans')
const {clean,decode}=require('../miniprogram/data/card')
const {decide}=require('../cloudfunctions/match/service')
test('从已选场次改期时保留卡司，只替换原场',()=>{
  const state={filters:['杨舒妍','王浩楠'],plans:{},saved:true}
  const old=sessions[0].id
  const planned=select(state,old,'确定去')
  const alternatives=list(planned,old)
  assert.equal(alternatives.length,2)
  const next=select(planned,alternatives[0].id,'确定去',old)
  assert.deepEqual(Object.keys(next.plans),[alternatives[0].id])
  assert.deepEqual(next.filters,state.filters)
})
test('名片链接仅含公开字段，兼容特殊字符',()=>{
  const card=clean({nickname:'戏友',note:'100% & 🎭',plans:['私人排期']})
  assert.equal(card.plans,undefined)
  assert.deepEqual(decode(encodeURIComponent(JSON.stringify(card))),card)
  assert.equal(decode('%'),null)
})
test('双向同意、只返回交集、单次领取与过期',()=>{
  const invite={owner:'A',choices:['1','2'],expires:100}
  assert.deepEqual(decide(invite,'B','read',[],1),{status:'guest'})
  assert.throws(()=>decide(invite,'A','accept',['1'],1))
  const accepted=decide(invite,'B','accept',['2','3'],1)
  const done={...invite,...accepted.update}
  for(const user of ['A','B']) assert.deepEqual(decide(done,user,'read',[],1),{status:'done',matches:['2']})
  assert.deepEqual(done.choices,[])
  assert.throws(()=>decide(done,'C','accept',['1'],1))
  assert.throws(()=>decide(invite,'B','read',[],100))
  assert.deepEqual(decide(invite,'B','accept',['3'],1).matches,[])
  assert.equal(decide(invite,'A','cancel',[],1).remove,true)
})
test('客户端与云端使用相同的场次标识',()=>{
  assert.deepEqual(require('../cloudfunctions/match/session-ids.json'),sessions.map(s=>s.id))
  assert.equal(new Set(sessions.map(s=>s.id)).size,sessions.length)
})
