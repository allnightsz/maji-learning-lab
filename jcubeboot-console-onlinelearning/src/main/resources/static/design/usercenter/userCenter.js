var app = new Vue({
    el: "#app",
    methods: {
        goLogin: function(){
            this.$toast({
                message: '提示信息',
                duration: 5000
            })
            var t;
            clearTimeout(t)
            t = setTimeout(window.open('./login','_self'), 5000)
        }
    }
})