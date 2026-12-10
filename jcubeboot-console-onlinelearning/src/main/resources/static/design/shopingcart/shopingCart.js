new Vue({
  el: '#app',
  computed: {
    checkAll: {
      get() {
        //获取的时候就，遍历数组，如果有false就返回false
        var ans = true
        this.shopItems.map(item => {
          if(item.checkVal === false){
            ans = false
          }
        })
        return ans
      },
      set(val){
        //在set时同时改变样式
        this.shopItems.map(item => {
          item.checkVal = val
          if(val){
            item.checkBg = 'checked'
          }else{
            item.check = 'uncheck'
          }
        })
        return val
      }
    },
    checkBg: function() {
      if(this.checkAll){
        return 'checked'
      }else{
        return 'uncheck'
      }
    },
    allPrice: function() {
      var ans = 0
      this.shopItems.map(item => {
        if(item.checkVal){
          ans += (item.price*item.Num)
        }
      })
      return ans
    }
  },
  filters:{
    toFixedTo(val){
      val = Number(val)
      return val.toFixed(2)
    }
  },
  methods:{
    addOrminus(index,n){
      this.shopItems[index].Num += n
      if(this.shopItems[index].Num === 0){
        this.shopItems.splice(index,1)
      }
    },
    change(index){ 
      //console.log('点击事件'+this.checkVal)
      console.log(this.shopItems[index].checkVal)
      if(!this.shopItems[index].checkVal) {
        this.shopItems[index].checkBg = 'checked'
      } else {
        this.shopItems[index].checkBg = 'uncheck'
      }
    },
    changeAll(){
      this.shopItems.map((item,index) => {
        console.log(index)
        this.change(index)
      })
    }
  },
  data: {
    isEditBox: false,
    shopItems: [
      { name: '00罗氏 罗康全活力型血糖试纸50片+50针头', Num: 1, price: 129.555, checkBg: 'uncheck', checkVal: false },
      { name: '11罗氏 罗康全活力型血糖试纸50片+50针头', Num: 1, price: 129.00, checkBg: 'uncheck', checkVal: false },
      { name: '22罗氏 罗康全活力型血糖试纸50片+50针头', Num: 1, price: 129.50, checkBg: 'uncheck', checkVal: false },
      { name: '33罗氏 罗康全活力型血糖试纸50片+50针头', Num: 1, price: 129.00, checkBg: 'uncheck', checkVal: false },
      { name: '44罗氏 罗康全活力型血糖试纸50片+50针头', Num: 1, price: 129.00, checkBg: 'uncheck', checkVal: false },
      { name: '55罗氏 罗康全活力型血糖试纸50片+50针头', Num: 1, price: 129.00, checkBg: 'uncheck', checkVal: false },
      { name: '66罗氏 罗康全活力型血糖试纸50片+50针头', Num: 1, price: 129.00, checkBg: 'uncheck', checkVal: false },
      { name: '77罗氏 罗康全活力型血糖试纸50片+50针头', Num: 1, price: 129.00, checkBg: 'uncheck', checkVal: false },
      { name: '88罗氏 罗康全活力型血糖试纸50片+50针头', Num: 1, price: 129.00, checkBg: 'uncheck', checkVal: false },
      { name: '99罗氏 罗康全活力型血糖试纸50片+50针头', Num: 1, price: 129.00, checkBg: 'uncheck', checkVal: false },
      { name: 'aa罗氏 罗康全活力型血糖试纸50片+50针头', Num: 1, price: 129.00, checkBg: 'uncheck', checkVal: false }
    ]
  }
})