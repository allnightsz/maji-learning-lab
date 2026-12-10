var app = new Vue({
    el: "#app",
    data: {
        username: '示例用户',
        sex: '男',
        phone: '',
        value: ''
    },
    methods: {
        changeSex: function(){
            this.$messagebox({
                title: '提示',
                message: '<input type="radio" name="item" v-model="sex" label="1"><label>男</label></br><input type="radio" name="item" v-model="sex" label="1"><label>女</label>',
                showCancelButton: true
            })
        }
    }
})