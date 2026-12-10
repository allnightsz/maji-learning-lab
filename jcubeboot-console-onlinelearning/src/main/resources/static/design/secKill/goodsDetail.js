var app = new Vue({
    el: "#app",
    data: {
        popupVisible: false
    },
    methods: {
        addMyCar: function(){
            // console.log("lalala")
            var ele = document.getElementsByClassName('pay-add-to-shoppingcart')[0]
            var ele2 = document.getElementsByClassName('pay-buy-next')[0]
            ele.style.display = 'block'
            ele2.style.display = 'none'
            this.popupVisible = true
        },
        closeAddMyCar: function() {
            this.popupVisible = false
        },
        purchase: function () {
            var ele = document.getElementsByClassName('pay-add-to-shoppingcart')[0]
            var ele2 = document.getElementsByClassName('pay-buy-next')[0]
            ele.style.display = 'none'
            ele2.style.display = 'block'
            this.popupVisible = true
        },
        goOrderDetail: function(){
            window.location.href = './orderDetail'
        }
    }
})