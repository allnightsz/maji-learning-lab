var vm = new Vue({
        el: '#app',
        data: {
            payMethod: true, // 支付方式
            number: 1, // 数量
            price: 199.00, // 单价
            text: '', // 买家留言
            textLength: 0 // 买家留言字数
        },
        watch:{
            number(val){
                if(val < 1){
                    this.number = 1
                }
            },
            text(val){
                this.textLength = val.length
            }
        }
    })