var app = new Vue({
    el: "#app",
    data: {
        addressList: [
            { id: 1, name:'示例收件人', tel: '', address: '待填写地址', type: 'default' },
            { id: 2, name:'示例收件人', tel: '', address: '待填写地址', type: 'other' },
            { id: 3, name:'示例收件人', tel: '', address: '待填写地址', type: 'other' },
            { id: 4, name:'示例收件人', tel: '', address: '待填写地址', type: 'other' },
            { id: 5, name:'示例收件人', tel: '', address: '待填写地址', type: 'other' },
            { id: 6, name:'示例收件人', tel: '', address: '待填写地址', type: 'other' }
        ]
    },
    computed: {
        defaultAddress: function() {
            var ans = null
            this.addressList.map(function(item) {
                if (item.type === 'default') {
                    ans = item
                }
            })
            return ans
        },
        otherAddressList: function() {
          var ans = this.addressList.filter(item => {
            return item.type === 'other'
          })
          return ans
        }
    },
    methods: {
      delAddress(item) {
        this.$messagebox.confirm('确定删除该地址？').then(action => {
          if(action === 'confirm') {
            this.addressList.splice(this.addressList.indexOf(item), 1)
          }
        })
      },
      setDefault(item) {
        //首先把当前的default更改为other，然后将当前项设置为default
        if(this.defaultAddress !== null) {
            this.addressList[this.addressList.indexOf(this.defaultAddress)].type = 'other'
        }
        this.addressList[this.addressList.indexOf(item)].type = 'default'
      }
    }
})