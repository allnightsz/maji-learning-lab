var vm = new Vue({
    el: '#app',
    data: {
        selected : "1",
        selectedChild: "1",
        selectValue: "1"
    },
    watch:{
        selected(val){
            if(val === "1"){
                this.selectValue = "1"
                this.selectedChild = "1"
            }
            else{
                this.selectValue = "5"
                this.selectedChild = "1"
            }
        },
        selectedChild(val){
            if(this.selected === "1"){
                this.selectValue = val
                console.log(this.selectValue)
            }
            else{
                this.selectValue = (parseInt(val) + 4).toString()
                console.log(this.selectValue)
            }
        }
    }
})