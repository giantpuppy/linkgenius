const {clean}=require('../../data/card')
Page({
  data:{card:null,draft:{},editing:false,received:[]},
  onShow(){
    wx.hideShareMenu()
    this.setData({card:wx.getStorageSync('my-card')||null,received:wx.getStorageSync('card-book')||[]})
  },
  edit(){this.setData({draft:clean(this.data.card),editing:true})},
  input(e){this.setData({['draft.'+e.currentTarget.dataset.field]:e.detail.value})},
  save(){
    const card=clean(this.data.draft)
    if(!card.nickname) return wx.showToast({title:'请填写昵称',icon:'none'})
    wx.setStorageSync('my-card',card)
    this.setData({card,editing:false})
  },
  cancel(){this.setData({editing:false})},
  match(){wx.navigateTo({url:'/pages/match/match'})},
  onShareAppMessage(){return {title:this.data.card.nickname+'的剧友名片',path:'/pages/guest/guest?card='+encodeURIComponent(JSON.stringify(clean(this.data.card)))}}
})
