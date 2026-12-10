new Vue({
    el:'#app',
    computed:{
      temp:function(){
        console.log(this.selected)
      }
    },
    methods: {
      borderColor(item){
        var color = '#ff4d64' 
        color = this.filterColor(item.type)
        return {borderColor: color}
      },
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
      },
      leadCoupon(id){
        console.log(id)
      }
    },
    data: {
      couponItems:[
        {id: 1, name: '咫尺折扣券', use: '打9.9折', type:'折'},
        {id: 1, name: '咫尺代金券', use: '打9.9折', type:'代'},
        {id: 1, name: '咫尺兑换券', use: '打9.9折', type:'兑'},
        {id: 1, name: '咫尺储值券', use: '打9.9折', type:'储'},
        {id: 1, name: '咫尺满减券', use: '打9.9折', type:'减'},
        {id: 1, name: '咫尺通用券', use: '打9.9折', type:'通'},
        {id: 1, name: '咫尺折扣券', use: '打9.9折', type:'折'}
      ],
      color:{
        "折": 'rgb(194,123,160)',
        "代": 'rgb(142,124,195)',
        "储": 'rgb(61,133,198)',
        "兑": 'rgb(106,168,79)',
        "减": 'rgb(255,153,0)'
      },
      selected:'1'
    }
  })