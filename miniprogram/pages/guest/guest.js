const {decode}=require('../../data/card')
Page({
  data:{card:null,saved:false},
  onLoad(options){wx.hideShareMenu();this.setData({card:decode(options.card)})},
  collect(){
    const card=this.data.card, book=wx.getStorageSync('card-book')||[]
    if(!book.some(c=>JSON.stringify(c)===JSON.stringify(card))) wx.setStorageSync('card-book',[card,...book])
    this.setData({saved:true})
  },
  mine(){wx.switchTab({url:'/pages/card/card'})}
})
