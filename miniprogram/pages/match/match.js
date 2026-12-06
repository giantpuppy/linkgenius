const {sessions}=require('../../data/run')
const plans=require('../../data/plans')
Page({
  data:{token:'',status:'new',choices:[],options:[],matches:[],history:[],busy:false,error:''},
  onLoad(query){
    wx.hideShareMenu()
    this.setData({token:query.invite||''})
  },
  onShow(){
    const state=plans.load()
    const options=state.paused?[]:sessions.filter(s=>state.plans[s.id]==='确定去')
    this.setData({options,choices:[],history:(wx.getStorageSync('match-history')||[]).filter(i=>i.until>Date.now())})
    if(this.data.token) this.request('read')
  },
  toggle(e){this.setData({choices:e.detail.value})},
  schedule(){wx.switchTab({url:'/pages/schedule/schedule'})},
  open(e){this.setData({token:e.currentTarget.dataset.token});this.request('read')},
  reset(){this.setData({token:'',status:'new',matches:[],choices:[],error:''})},
  act(e){this.request(e.currentTarget.dataset.action)},
  async request(action){
    if(this.data.busy) return
    this.setData({busy:true,error:''})
    try{
      if(!wx.cloud) throw Error('请使用已启用云开发的小程序环境')
      const {result}=await wx.cloud.callFunction({name:'match',data:{action,token:this.data.token,choices:this.data.choices}})
      if(result.error) throw Error(result.error)
      const token=result.token||this.data.token
      let history=this.data.history
      if(action==='create'){
        history=[{token,until:Date.now()+86400000,label:new Date().toLocaleString()},...history]
      }
      if(action==='cancel') history=history.filter(i=>i.token!==token)
      wx.setStorageSync('match-history',history)
      this.setData({history,token,status:result.status,matches:sessions.filter(s=>(result.matches||[]).includes(s.id))})
      if(action==='cancel') this.reset()
    }catch(e){
      this.setData({error:e.message||'连接失败，请检查云环境后重试',status:action==='read'?'unavailable':this.data.status})
    }finally{this.setData({busy:false})}
  },
  onShareAppMessage(){
    if(this.data.status!=='owner') return {title:'排期天菜',path:'/pages/schedule/schedule'}
    return {title:'一起确认有没有同场',path:'/pages/match/match?invite='+this.data.token}
  }
})
