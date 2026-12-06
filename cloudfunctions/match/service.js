// 文档只允许云函数读取。匹配后仅留参与者标识与交集，原选择随事务一并清空。
function decide(invite,user,action,choices,now){
  if(!invite || now>=invite.expires) throw Error('邀请已失效')
  const owner=user===invite.owner
  if(action==='accept'){
    if(owner) throw Error('请转发给约好的剧友')
    if(invite.guest===user) return {status:'done',matches:invite.matches}
    if(invite.guest) throw Error('邀请已被使用')
    const matches=choices.filter(id=>invite.choices.includes(id))
    return {status:'done',matches,update:{guest:user,matches,choices:[]}}
  }
  if(action==='cancel' && owner) return {status:'closed',remove:true}
  if(!owner && invite.guest && invite.guest!==user) throw Error('邀请已被使用')
  return invite.guest?{status:'done',matches:invite.matches}:{status:owner?'owner':'guest'}
}
module.exports={decide}
