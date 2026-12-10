const vm = new Vue({
    el: '#app',
    data: {
        popupVisible: false,
        popupVisibleGroup: false
    },
    methods: {
        goCollageRules(){
            window.location.href="collageRules"
        },
        goOrder(){
            window.location.href="order"
        }
    }
})
