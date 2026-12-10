var app = new Vue({
  el: '#app',
  computed: {
    cityItems: function() {
      
      //遍历省份列表，找到该省份的id
      var id = null
      this.provinceList.map(item => {
        if(item.name === this.province) {
          id = item.id
        }
      })
      // console.log(this.cityList[id])
      return this.cityList[id]
    },
    areaItems: function() {
      var cityItem = null
      var id = null
      if(this.cityItems !== null && this.cityItems !== undefined){
        cityItem = Array.from(this.cityItems)
      }
      if(cityItem !== null){
        cityItem.map(item => {
          if(item.name === this.city){
            id = item.id
          }
        })
      }
      return this.areaList[id]
    }
  },
  methods: {
    saveAddress() {
      var region= '' + this.province + this.city + this.area + this.fullAddress
      this.formData.address = region
      console.log(this.formData)
    }
  },
  data: {
    formData: {name: '', tel: '', address: ''},
    province: '北京市',
    city: '',
    area: '',
    fullAddress: '',
    //region: '' + this.province + this.city + this.area + this.fullAddress,
    provinceList: [
      { "name": "北京市", "id": "110000"},
      { "name": "天津市", "id": "120000"},
      { "name": "河北省", "id": "130000"},
      { "name": "山西省", "id": "140000"}
    ],
    cityList: {
      "110000": [
        { "province": "北京市", "name": "市辖区", "id": "110100"}
      ],
      "120000": [
        { "province": "天津市", "name": "市辖区", "id": "120100" }
      ],
      "130000": [
        {"province": "河北省", "name": "石家庄市", "id": "130100"},
        {"province": "河北省", "name": "唐山市", "id": "130200"}
      ],
      "140000": [
        {"province": "山西省", "name": "太原市", "id": "140100"},
        {"province": "山西省", "name": "大同市", "id": "140200"},
        {"province": "山西省", "name": "阳泉市", "id": "140300"}
      ]
    },
    areaList: {
      "110100": [
        { "city": "市辖区", "name": "东城区", "id": "110101"},
        { "city": "市辖区", "name": "西城区", "id": "110102"},
        { "city": "市辖区", "name": "朝阳区", "id": "110105"},
        { "city": "市辖区",  "name": "丰台区", "id": "110106"}
      ],
      "120100": [
        { "city": "市辖区", "name": "和平区", "id": "120101"},
        { "city": "市辖区", "name": "河东区", "id": "120102"},
        { "city": "市辖区", "name": "河西区", "id": "120103"},
        { "city": "市辖区", "name": "南开区", "id": "120104"}
      ],
      "130100": [
        { "city": "石家庄市", "name": "市辖区", "id": "130101"}, 
        { "city": "石家庄市", "name": "长安区", "id": "130102"}, 
        { "city": "石家庄市", "name": "桥西区", "id": "130104"}
      ],
      "130200": [
        { "city": "唐山市", "name": "市辖区", "id": "130201"}, 
        { "city": "唐山市", "name": "路南区", "id": "130202"}, 
        { "city": "唐山市", "name": "路北区", "id": "130203"}
      ],
      "140100": [
        { "city": "太原市", "name": "市辖区", "id": "140101"},
        { "city": "太原市", "name": "小店区", "id": "140105"}
      ],
      "140200": [
        { "city": "大同市", "name": "市辖区", "id": "140201"}, 
        { "city": "大同市", "name": "城区", "id": "140202"}
      ],
      "140300": [
        { "city": "阳泉市", "name": "市辖区", "id": "140301"}, 
        { "city": "阳泉市", "name": "城区", "id": "140302"}
      ]
    }
  }
})