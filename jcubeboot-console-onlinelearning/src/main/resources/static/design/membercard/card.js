var App = new Vue({
    el: "#app",
    data: {
        popup: false,
        activeName: '1',
        isdisplay: false,
        isdisplay2: false,
        down: true,
        inform:{
            name: '示例会员',
            num: ''
        }
    },
    methods: {
        change: function () {
           this.popup = true
        },
        close: function () {
            this.popup = false
        },
        display: function () {
            if(this.isdisplay == false)
            {
                this.isdisplay = true
            }
            else {
                this.isdisplay = false
            }
        },
        display2: function () {
            if(this.isdisplay2 == false)
            {
                this.isdisplay2 = true
            }
            else {
                this.isdisplay2 = false
            }
        }
    }
})