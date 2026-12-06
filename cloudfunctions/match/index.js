const cloud=require('wx-server-sdk')
const crypto=require('crypto')
const {decide}=require('./service')
cloud.init({env:cloud.DYNAMIC_CURRENT_ENV})
const db=cloud.database()
const ids=require('./session-ids.json')
exports.main=async (event)=>{
  const user=cloud.getWXContext().OPENID
  if(!user) return {error:'请从微信小程序打开'}
  const {action,token}=event
  let choices=[]
  if(['create','accept'].includes(action)){
    if(!Array.isArray(event.choices) || !event.choices.length || event.choices.length>ids.length ||
      event.choices.some(id=>!ids.includes(id))) return {error:'请选择本轮有效场次'}
    choices=[...new Set(event.choices)]
  }
  if(action==='create'){
    const token=crypto.randomBytes(24).toString('hex')
    await db.collection('match_invites').doc(token).set({data:{owner:user,choices,expires:Date.now()+86400000}})
    return {token,status:'owner'}
  }
  if(!['read','cancel','accept'].includes(action)||!/^\w{48}$/.test(token||'')) return {error:'邀请无效'}
  try{
    return await db.runTransaction(async transaction=>{
      const ref=transaction.collection('match_invites').doc(token)
      const {data}=await ref.get()
      const {update,remove,...result}=decide(data,user,action,choices,Date.now())
      if(update) await ref.update({data:update})
      if(remove) await ref.remove()
      return result
    })
  }catch(error){
    const messages=['邀请已失效','请转发给约好的剧友','邀请已被使用']
    return {error:messages.includes(error.message)?error.message:'邀请不可用，请刷新或重新邀请'}
  }
}
