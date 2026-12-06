// Node.js 18+ 云函数。只请求公共资料，客户端无需提供地址或凭据。
const {toRuns} = require('./normalize')
exports.main = async () => {
  const url = new URL('/rest/v1/public_shows', process.env.SUPABASE_URL)
  url.searchParams.set('select', 'source_show_key,name,theater,source_url,public_performances(source_perf_key,date,time,public_cast_members(position,actor_name))')
  const response = await fetch(url, {headers:{apikey:process.env.SUPABASE_PUBLISHABLE_KEY}, signal:AbortSignal.timeout(8000)})
  if (!response.ok) throw new Error('排期读取失败 ' + response.status)
  return {runs:toRuns(await response.json())}
}
