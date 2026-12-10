var vm = new Vue({
        el: '#app',
        data:{
            GoodList:[
                {
                    title:"新生儿礼盒",
                    pricemin: '140',
                    pricemax: '140',
                    price: '199.00',
                    imgUrl: 'http://img.weiye.me/zcimgdir/album/file_59c37ea99aa3d.png'
                },
                {
                    title:"澳贝乖乖小鸭",
                    pricemin: '59',
                    pricemax: '59',
                    price: '79.00',
                    imgUrl: 'http://img.weiye.me/zcimgdir/album/file_59c37de3f3296.jpg'
                }
            ]
        },
        methods: {
            goGoodDetail(){
                window.location.href="goodDetail"
            }
        }
    })