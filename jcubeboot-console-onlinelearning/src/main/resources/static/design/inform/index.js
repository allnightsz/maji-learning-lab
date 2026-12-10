var app = new Vue ({
    el: "#app",
    data: {
        selected: "1",
        items:[
            {title: '站内群发', time: '两小时前', text: '123456',url:'card',img:'../../../static/img/avatar.png'},
            {title: '站内群发', time: '两小时前', text: '123456', slot:'订单号123456789'},
            {title: '站内群发', time: '两小时前', text: '123456'},
            {title: '站内群发', time: '两小时前', text: '123456'}
        ],
        news:[
            {title: '互动消息', time: '两小时前', text: '654321'}
        ]
    }
})