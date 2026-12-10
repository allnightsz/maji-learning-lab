<template>
  <div class="login-container">
    <div class="center-container">
      <el-row>
        <el-col :span="14" class="login-left">
          <div class="logo">
            <img :src="require('@/assets/images/team-logo.png')" alt="">
          </div>
          <p class="title">码迹</p>
          <p class="abstract">面向编程学习过程的智能反馈系统</p>
          <div class="img" aria-hidden="true">
            <img :src="require('@/assets/images/Login_img_Illustration.png')">
          </div>
        </el-col>
        <el-col :span="10">
            <el-form class="login-form" autoComplete="on" :model="loginForm" :rules="loginRules" ref="loginForm" label-position="left">
              <div class="title-container">
                <h3 class="title">教学管理登录</h3>
              </div>
              <div class="usernamelogin" v-show="usernameLogin">
                <el-form-item class="username" prop="username">
                  <el-input name="username" type="text" v-model="loginForm.username" autoComplete="on" placeholder="用户名" />
                </el-form-item>
                <el-form-item class="password" prop="password">
                  <el-input name="password" :type="passwordType" @keyup.enter.native="handleLogin" v-model="loginForm.password" autoComplete="on" placeholder="密码" />
                </el-form-item>
                <el-form-item class="bottom-text">
                  <el-row>
                    <el-col :span="12" class="changetext">
                      <span>记住密码</span>
                    </el-col>
                    <el-col :span="12" class="forgotpassword">
                      <span>忘记密码？</span>
                    </el-col>
                  </el-row>
                </el-form-item>
                <el-form-item class="login-btn">
                  <el-button type="primary" style="width:100%;margin-bottom:30px;" :loading="loading" @click.native.prevent="handleLogin">{{$t('login.logIn')}}</el-button>
                </el-form-item>
              </div>

              <!-- <div class="qrcode" v-show="!usernameLogin">
                <qrcode-login ref="qrcodelogin"></qrcode-login>
              </div>
              <div class="other-login">
                <div class="title">
                  <p class="title-text"><span>其他登录方式</span></p>
                </div>
              </div>
              <div class="wechat-login">
                <div @click="showDialog=true">
                  <img :src="require('@/assets/images/Login_icon_wechat_nor.png')">
                  <p class="text">微信</p>
                </div>
              </div>
              <img class="qr-code" @click="changeLoginType" v-show="usernameLogin" :src="require('@/assets/images/Login_img_QRcode_nor.png')">
              <img class="qr-code" @click="changeLoginType" v-show="!usernameLogin" :src="require('@/assets/images/Login_img_PC_nor.png')"> -->
            </el-form>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script>
import LangSelect from '@/components/LangSelect'
import QrcodeLogin from './qrCodeLogin'
// import { getSchoolLogo } from '@/api/login'
import { getQueryParams } from '@/utils/urlUtil'
export default {
  components: { LangSelect, QrcodeLogin },
  name: 'login',
  data() {
    const validateUsername = (rule, value, callback) => {
      callback()
    }
    const validatePassword = (rule, value, callback) => {
      if (value.length < 5) {
        callback(new Error('密码不能小于6位'))
      } else {
        callback()
      }
    }
    return {
      params: {},
      usernameLogin: true,
      loginForm: {
        username: '',
        password: ''
      },
      loginRules: {
        username: [{ required: true, trigger: 'blur', message: '用户名不能为空' }, { validator: validateUsername }],
        password: [{ required: true, trigger: 'blur', message: '密码不能为空' }, { validator: validatePassword }]
      },
      passwordType: 'password',
      loading: false,
      showDialog: false
    }
  },
  methods: {
    showPwd() {
      if (this.passwordType === 'password') {
        this.passwordType = ''
      } else {
        this.passwordType = 'password'
      }
    },
    handleLogin() {
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          this.loading = true
          this.$store.dispatch('LoginByUsername', this.loginForm).then(() => {
            this.loading = false
            this.$router.push({ path: '/' })
          }).catch(() => {
            this.loading = false
          })
        } else {
          return false
        }
      })
    },
    afterQRScan() {
      // const hash = window.location.hash.slice(1)
      // const hashObj = getQueryObject(hash)
      // const originUrl = window.location.origin
      // history.replaceState({}, '', originUrl)
      // const codeMap = {
      //   wechat: 'code',
      //   tencent: 'code'
      // }
      // const codeName = hashObj[codeMap[this.auth_type]]
      // if (!codeName) {
      //   alert('第三方登录失败')
      // } else {
      //   this.$store.dispatch('LoginByThirdparty', codeName).then(() => {
      //     this.$router.push({ path: '/' })
      //   })
      // }
    },
    changeLoginType() {
      this.usernameLogin = !this.usernameLogin
      if (!this.usernameLogin) {
        this.$refs.qrcodelogin.initQrCode()
      }
    }
  },
  created() {
    // window.addEventListener('hashchange', this.afterQRScan)
    this.$nextTick(e => {
      this.params = getQueryParams()
      if (!this.params.appid) {
        const separator = window.location.search ? '&' : '?'
        const newUrl = window.location.pathname + separator + 'appid=123' + window.location.hash
        window.location.replace(newUrl)
      }
    })
  },
  destroyed() {
    // window.removeEventListener('hashchange', this.afterQRScan)
  }
}
</script>
<style lang="scss" src="@/styles/login-maji.scss"></style>
