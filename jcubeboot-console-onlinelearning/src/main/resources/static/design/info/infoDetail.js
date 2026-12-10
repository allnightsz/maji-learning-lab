new Vue({
  el: '#app',
  computed:{
    imgPath:function(){
      if(this.isLaud){
        return '/static/icon/zan.png'
      }else{
        return '/static/icon/unzan.png'
      }
    }
  },
  data:{
    item:{title:'卡塔尔政变：老子被儿子赶下台，9年后才被允许回国',con:'',reward:1,read:20,category:'政变',time:'2018-03-02'},
    comments:[
      // {id:1,con:'这是一条评论'}
    ],
    zan:10,
    isComment: false,
    reply:'',
    isLaud: false
  },
  methods:{
    publishReply(){
      console.log(this.reply)
      this.isComment = !this.isComment
    },
    laud(){
      this.isLaud = !this.isLaud
    },
    share(){
    }
  }
})