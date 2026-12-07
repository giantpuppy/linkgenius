const fields={nickname:16,show:40,actor:30,note:60}
function clean(value){
  const result={}
  for(const key of Object.keys(fields)){
    const text=value && typeof value[key]==='string'?value[key]:''
    result[key]=Array.from(text.trim()).slice(0,fields[key]).join('')
  }
  return result
}
function decode(payload){
  try{
    const value=payload.startsWith('{')?payload:decodeURIComponent(payload)
    const card=clean(JSON.parse(value))
    return card.nickname?card:null
  }catch{ return null }
}
module.exports={clean,decode}
