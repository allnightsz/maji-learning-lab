new Vue({
  el:'#app',
  data:{
    item:{name:'咫尺折扣券',use:'9.9折',begin:'2017-12-27',end:'2019-12-21',type:'折'},
    color:{
      "折": 'rgb(194,123,160)',
      "代": 'rgb(142,124,195)',
      "储": 'rgb(61,133,198)',
      "兑": 'rgb(106,168,79)',
      "减": 'rgb(255,153,0)'
    },
    showQrcode: true
  },
  methods:{
    bgColor(item){
      var color = '#ff4d64' 
      color = this.filterColor(item.type)
      return {backgroundColor:color}
    },
    filterColor(type){
      if(type === '折'){
        return this.color.折
      }
      if(type === '代'){
        return this.color.代
      }
      if(type === '储'){
        return this.color.储
      }
      if(type === '兑'){
        return this.color.兑
      }
      if(type === '减'){
        return this.color.减
      }
    }
  }
})