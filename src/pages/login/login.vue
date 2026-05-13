<template>
  <view class="container">
    <view class="logo-section">
      <text class="logo-icon">🧑‍🤝‍🧑</text>
      <text class="logo-text">搭子圈</text>
      <text class="logo-desc">找到你的专属搭子</text>
    </view>

    <view class="form-section">
      <view class="form-item">
        <input 
          v-model="phone" 
          class="form-input" 
          placeholder="请输入手机号"
          type="number"
          maxlength="11"
        />
      </view>

      <view class="form-item">
        <input 
          v-model="password" 
          class="form-input" 
          placeholder="请输入密码"
          :password="showPassword ? false : true"
        />
        <view class="eye-btn" @click="showPassword = !showPassword">
          <text>{{ showPassword ? '🙈' : '👁️' }}</text>
        </view>
      </view>

      <view class="form-item">
        <view class="send-code-btn" :class="{ active: canSendCode }" @click="sendCode">
          <text>{{ codeText }}</text>
        </view>
      </view>

      <view class="form-item">
        <input 
          v-model="code" 
          class="form-input" 
          placeholder="请输入验证码"
          type="number"
          maxlength="6"
        />
      </view>

      <view class="login-btn" @click="handleLogin">
        <text>登录</text>
      </view>

      <view class="other-options">
        <text class="option-text" @click="goToRegister">注册新账号</text>
        <text class="option-divider">|</text>
        <text class="option-text">忘记密码</text>
      </view>
    </view>

    <view class="third-party">
      <view class="divider">
        <view class="divider-line"></view>
        <text class="divider-text">其他登录方式</text>
        <view class="divider-line"></view>
      </view>
      <view class="third-party-btns">
        <view class="third-btn" @click="handleWechatLogin">
          <text class="third-icon">💬</text>
          <text class="third-text">微信</text>
        </view>
        <view class="third-btn" @click="handlePhoneLogin">
          <text class="third-icon">📱</text>
          <text class="third-text">手机号</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const phone = ref('')
const password = ref('')
const code = ref('')
const showPassword = ref(false)
const codeCountdown = ref(0)

const canSendCode = computed(() => {
  return phone.value.length === 11 && codeCountdown.value === 0
})

const codeText = computed(() => {
  if (codeCountdown.value > 0) {
    return `${codeCountdown.value}s`
  }
  return '获取验证码'
})

const sendCode = () => {
  if (!canSendCode.value) return
  
  uni.showToast({
    title: '验证码已发送',
    icon: 'success'
  })
  
  codeCountdown.value = 60
  const timer = setInterval(() => {
    codeCountdown.value--
    if (codeCountdown.value === 0) {
      clearInterval(timer)
    }
  }, 1000)
}

const handleLogin = () => {
  if (!phone.value || !password.value) {
    uni.showToast({
      title: '请填写账号密码',
      icon: 'none'
    })
    return
  }
  
  uni.showLoading({
    title: '登录中...'
  })
  
  setTimeout(() => {
    uni.hideLoading()
    uni.showToast({
      title: '登录成功',
      icon: 'success'
    })
    setTimeout(() => {
      uni.switchTab({
        url: '/pages/mine/mine'
      })
    }, 1500)
  }, 1000)
}

const goToRegister = () => {
  uni.navigateTo({
    url: '/pages/register/register'
  })
}

const handleWechatLogin = () => {
  uni.showToast({
    title: '微信登录开发中',
    icon: 'none'
  })
}

const handlePhoneLogin = () => {
  uni.showToast({
    title: '手机号快捷登录开发中',
    icon: 'none'
  })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 60rpx 32rpx;
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80rpx 0;
}

.logo-icon {
  font-size: 120rpx;
  margin-bottom: 24rpx;
}

.logo-text {
  font-size: 48rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 16rpx;
}

.logo-desc {
  font-size: 28rpx;
  color: #999999;
}

.form-section {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 32rpx;
}

.form-item {
  position: relative;
  margin-bottom: 24rpx;
}

.form-item:last-child {
  margin-bottom: 0;
}

.form-input {
  width: 100%;
  height: 88rpx;
  padding: 0 24rpx;
  background-color: #f5f5f5;
  border-radius: 12rpx;
  font-size: 28rpx;
}

.eye-btn {
  position: absolute;
  right: 24rpx;
  top: 50%;
  transform: translateY(-50%);
  font-size: 32rpx;
}

.send-code-btn {
  width: 100%;
  height: 88rpx;
  background-color: #f5f5f5;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.send-code-btn text {
  font-size: 28rpx;
  color: #999999;
}

.send-code-btn.active {
  background-color: #52c41a;
}

.send-code-btn.active text {
  color: #ffffff;
}

.login-btn {
  width: 100%;
  height: 88rpx;
  background-color: #52c41a;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 32rpx;
}

.login-btn text {
  font-size: 32rpx;
  font-weight: bold;
  color: #ffffff;
}

.other-options {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24rpx;
  margin-top: 24rpx;
}

.option-text {
  font-size: 26rpx;
  color: #666666;
}

.option-divider {
  font-size: 26rpx;
  color: #cccccc;
}

.third-party {
  padding-top: 48rpx;
}

.divider {
  display: flex;
  align-items: center;
  gap: 24rpx;
  margin-bottom: 32rpx;
}

.divider-line {
  flex: 1;
  height: 2rpx;
  background-color: #e8e8e8;
}

.divider-text {
  font-size: 24rpx;
  color: #999999;
}

.third-party-btns {
  display: flex;
  justify-content: center;
  gap: 64rpx;
}

.third-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;
}

.third-icon {
  font-size: 64rpx;
}

.third-text {
  font-size: 26rpx;
  color: #666666;
}
</style>
