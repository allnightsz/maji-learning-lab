<template>
  <div class="login-container student-login">
    <div class="center-container">
      <el-row>
        <el-col :span="14" class="login-left">
          <div class="logo">
            <img :src="require('@/assets/images/team-logo.png')" alt="">
          </div>
          <p class="title">码迹</p>
          <p class="abstract">面向编程学习过程的智能反馈系统</p>
          <div class="img" aria-hidden="true">
            <img class="page_img_logo" :src="require('@/assets/images/login/page_img_logo.png')">
          </div>
        </el-col>
        <el-col :span="10">
            <el-form class="login-form" autoComplete="on" :model="loginForm" :rules="loginRules" ref="loginForm" label-position="left">
              <div class="title-container">
                <h3 class="title">学生登录</h3>
              </div>
              <div class="usernamelogin" v-show="usernameLogin">
                <el-form-item class="username" prop="username">
                  <el-input id="username" name="username" type="text" v-model="loginForm.username" autoComplete="on" placeholder="用户名">
                    <img slot="prefix" class="el-input__prefix" :src="require('@/assets/images/Login_icon_account_nor.png')" >
                  </el-input>
                </el-form-item>
                <el-form-item class="password" prop="password">
                  <el-input name="password" :type="passwordType" @keyup.enter.native="handleLogin" v-model="loginForm.password" autoComplete="on" placeholder="密码" >
                    <img slot="prefix" class="el-input__prefix" :src="require('@/assets/images/Login_icon_psssword_nor.png')" >
                  </el-input>
                </el-form-item>
                <el-form-item class="bottom-text">
                  <el-row>
                    <el-col :span="12" class="changetext">
                      <el-checkbox v-model="checked"><span class="el-checkbox__label">记住密码</span></el-checkbox>
                    </el-col>
                    <el-col :span="12" class="forgotpassword">
                      <span>忘记密码请联系教师</span>
                    </el-col>
                  </el-row>
                </el-form-item>
                <el-form-item class="login-btn">
                  <el-button type="primary" style="width:100%;" :loading="loading" @click.native.prevent="handleLogin">立即登录</el-button>
                </el-form-item>
              </div>
            </el-form>
        </el-col>
      </el-row>
    </div>
  </div>
</template>
<script>
import LangSelect from '@/components/LangSelect'
import { getQueryParams } from '@/utils/urlUtil'
export default {
  components: { LangSelect },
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
      showDialog: false,
      checked: false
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
            const params = getQueryParams()
            if (!params.appid) {
              const newUrl = window.location.href.includes('?')
                ? `${window.location.origin}${window.location.pathname}${window.location.search}&appid=123`
                : `${window.location.origin}${window.location.pathname}?appid=123`
              window.history.replaceState({}, '', newUrl)
            }
            this.$router.push({ name: 'mycourseindex' })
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
    })
  },
  destroyed() {
    // window.removeEventListener('hashchange', this.afterQRScan)
  }
}
</script>

<style lang="scss">
.student-login {
  min-height: 100vh;
  background: linear-gradient(125deg, #edf5ff, #fff 78%);
  color: #203651;
  padding: 32px 5vw;
}
.student-login .center-container { max-width: 1180px; margin: 0 auto; }
.student-login .center-container > .el-row {
  display: flex;
  align-items: center;
  min-height: calc(100vh - 64px);
}
.student-login .login-left { padding-right: 7%; }
.student-login .logo img { display: block; width: 52px; }
.student-login .login-left .title { margin: 24px 0 10px; font-size: 46px; color: #2467bd; }
.student-login .abstract { margin: 0; font-size: 21px; }
.student-login .img img { display: block; width: 88%; max-width: 480px; margin-top: 30px; }
.student-login .login-form {
  width: 100%;
  max-width: 400px;
  margin-left: auto;
  padding: 30px;
  border: 1px solid #cddff2;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 8px 24px rgba(34, 76, 120, .08);
}
.student-login .title-container .title { margin: 0 0 32px; font-size: 26px; color: #203651; }
.student-login .login-form .el-input__inner { height: 44px; line-height: 44px; }
.student-login .login-btn .el-button { font-size: 16px; }
.student-login .bottom-text { color: #536b83; }
.student-login .forgotpassword { text-align: right; }
@media (max-width: 700px) {
  .student-login .center-container > .el-row { flex-direction: column; justify-content: center; }
  .student-login .el-col-14, .student-login .el-col-10 { width: 100%; max-width: 400px; }
  .student-login .login-left { padding: 0 0 24px; }
  .student-login .logo, .student-login .img { display: none; }
  .student-login .login-left .title { font-size: 32px; }
  .student-login .abstract { font-size: 16px; }
}

.student-login .el-input__prefix img { width: 17px; height: 17px; top: 50%; transform: translateY(-50%); }
.student-login .bottom-text, .student-login .bottom-text .el-checkbox__label { font-size: 13px; }
.student-login .changetext .el-checkbox__label .el-checkbox__label { padding-left: 0; }
.student-login .login-btn { margin-bottom: 0; }
</style>
