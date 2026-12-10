<template>
  <div>
    <img-sum ref="imgsum"  @selected="selectedImg"></img-sum>
    <div id="ueditor" style="height:200px;"></div>
  </div>
  
</template>
<script>

window.UEDITOR_HOME_URL = '/static/ueditor1.4.3.3/'

require('../../../static/ueditor1.4.3.3/ueditor.config')
require('../../../static/ueditor1.4.3.3/ueditor.all')
require('../../../static/ueditor1.4.3.3/lang/zh-cn/zh-cn.js')
const config = {

  toolbars: [
    ['fullscreen', 'source', 'undo', 'redo', 'bold', 'italic', 'underline', 'fontborder', 'strikethrough', 'superscript', 'subscript', 'removeformat', 'formatmatch', 'autotypeset', 'blockquote', 'pasteplain', '|', 'forecolor', 'backcolor', 'insertorderedlist', 'insertunorderedlist', 'selectall', 'cleardoc', '|',
      'fillimage']
  ],
  serverUrl: '^/AppFile/file/upload2',
  enableAutoSave: false
}

function register(vue) {
  window.UE.registerUI('fillimage', function(editor, uiName) {
    // 注册按钮执行时的command命令，使用命令默认就会带有回退操作
    editor.registerCommand(uiName, {
      execCommand: function() {
        vue.$refs['imgsum'].dialogVisibleIsTure()
      }
    })
    // 创建一个button
    var btn = new window.UE.ui.Button({
      // 按钮的名字
      name: uiName,
      // 提示
      title: '上传按钮',
      // 添加额外样式，指定icon图标，这里默认使用一个重复的icon
      cssRules: 'background-position: -726px -77px;',

      // 点击时执行的命令
      onclick: function() {
        // 这里可以不用执行命令,做你自己的操作也可
        editor.execCommand(uiName)
      }
    })
    // 当点到编辑内容上时，按钮要做的状态反射
    editor.addListener('selectionchange', function() {
      var state = editor.queryCommandState(uiName)
      if (state === -1) {
        btn.setDisabled(true)
        btn.setChecked(false)
      } else {
        btn.setDisabled(false)
        btn.setChecked(state)
      }
    })
    // 因为你是添加button,所以需要返回这个button
    return btn
  })
}
// require('ueditor')
// require('ueditor')
import imgSum from '@/components/Upload/imgSum'

export default {
  components: {
    imgSum
  },
  model: {
    prop: 'content',
    event: 'contentChangeModel'
  },

  props: ['content'],
  watch: {
    content(n, o) {
      console.log(new Date().getTime() + '-' + n)
    }
  },
  created() {
    register(this)
    this.$nextTick(e => {
      this.ueidtorInstance = window.UE.getEditor('ueditor', config)

      this.ueidtorInstance.ready(e => {
        this.ueidtorInstance.addListener('contentChange', e => {
          this.updateValue(this.ueidtorInstance.getContent())
        })
        setTimeout(() => { this.ueidtorInstance.setContent(this.content) }, 150)
      })
    })
  },
  beforeDestroy() {
    this.ueidtorInstance.destroy()
  },
  data() {
    return {
      ueidtorInstance: undefined
    }
  },
  methods: {
    updateValue(e) {
      this.$emit('contentChange', e)
      this.$emit('contentChangeModel', e)
    },
    selectedImg(data) {
      this.ueidtorInstance.setContent(`<img src="${data.path}" />`, true)
    }
  }

}
</script>
<style lang="scss">

// .edui-for-fillimage .edui-default .edui-icon{
//   background: url('../../assets/images/ueimg.jpg') no-repeat !important;
//   background-size: 20px 20px;
  
// }

</style>


