<template>
  <view class="container">
    <view class="header">
      <view class="back-btn" @click="goBack">
        <text>‹</text>
      </view>
      <text class="header-title">注册账号</text>
      <view class="placeholder"></view>
    </view>

    <scroll-view class="content" scroll-y>
      <view class="form-section">
        <view class="form-item">
          <text class="form-label">手机号</text>
          <input 
            v-model="phone" 
            class="form-input" 
            placeholder="请输入手机号"
            type="number"
            maxlength="11"
          />
        </view>

        <view class="form-item">
          <text class="form-label">验证码</text>
          <view class="code-row">
            <input 
              v-model="code" 
              class="code-input" 
              placeholder="请输入验证码"
              type="number"
              maxlength="6"
            />
            <view class="send-code-btn" :class="{ active: canSendCode }" @click="sendCode">
              <text>{{ codeText }}</text>
            </view>
          </view>
        </view>

        <view class="form-item">
          <text class="form-label">密码</text>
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
          <text class="form-label">确认密码</text>
          <input 
            v-model="confirmPassword" 
            class="form-input" 
            placeholder="请再次输入密码"
            :password="showConfirmPassword ? false : true"
          />
          <view class="eye-btn" @click="showConfirmPassword = !showConfirmPassword">
            <text>{{ showConfirmPassword ? '🙈' : '👁️' }}</text>
          </view>
        </view>

        <view class="form-item">
          <text class="form-label">昵称</text>
          <input 
            v-model="nickname" 
            class="form-input" 
            placeholder="请输入昵称"
            maxlength="20"
          />
        </view>

        <view class="agree-row">
          <view class="checkbox" :class="{ checked: agreed }" @click="agreed = !agreed">
            <text v-if="agreed">✓</text>
          </view>
          <text class="agree-text">我已阅读并同意</text>
          <text class="agree-link">《用户协议》</text>
          <text class="agree-text">和</text>
          <text class="agree-link">《隐私政策》</text>
        </view>

        <view class="register-btn" :class="{ active: canSubmit }" @click="handleRegister">
          <text>注册</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const phone = ref('')
const code = ref('')
const password = ref('')
const confirmPassword = ref('')
const nickname = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const agreed = ref(false)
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

const canSubmit = computed(() => {
  return phone.value.length === 11 && 
         code.value.length === 6 && 
         password.value.length >= 6 && 
         password.value === confirmPassword.value && 
         nickname.value.trim() && 
         agreed.value
})

const goBack = () => {
  uni.navigateBack()
}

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

const handleRegister = () => {
  if (!canSubmit.value) {
    if (!phone.value || phone.value.length !== 11) {
      uni.showToast({ title: '请输入正确的手机号', icon: 'none' })
    } else if (!code.value || code.value.length !== 6) {
      uni.showToast({ title: '请输入验证码', icon: 'none' })
    } else if (!password.value || password.value.length < 6) {
      uni.showToast({ title: '密码至少6位', icon: 'none' })
    } else if (password.value !== confirmPassword.value) {
      uni.showToast({ title: '两次密码不一致', icon: 'none' })
    } else if (!nickname.value.trim()) {
      uni.showToast({ title: '请输入昵称', icon: 'none' })
    } else if (!agreed.value) {
      uni.showToast({ title: '请同意用户协议', icon: 'none' })
    }
    return
  }
  
  uni.showLoading({
    title: '注册中...'
  })
  
  setTimeout(() => {
    uni.hideLoading()
    uni.showToast({
      title: '注册成功',
      icon: 'success'
    })
    setTimeout(() => {
      uni.navigateTo({
        url: '/pages/login/login'
      })
    }, 1500)
  }, 1000)
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 60rpx 32rpx 32rpx;
  background-color: #ffffff;
}

.back-btn {
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48rpx;
  color: #333333;
}

.header-title {
  font-size: 34rpx;
  font-weight: bold;
  color: #333333;
}

.placeholder {
  width: 64rpx;
}

.content {
  height: calc(100vh - 150rpx);
  padding: 24rpx 32rpx;
}

.form-section {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
}

.form-item {
  position: relative;
  margin-bottom: 24rpx;
}

.form-label {
  font-size: 26rpx;
  color: #666666;
  margin-bottom: 12rpx;
  display: block;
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
  top: 60rpx;
  font-size: 32rpx;
}

.code-row {
  display: flex;
  gap: 16rpx;
}

.code-input {
  flex: 1;
  height: 88rpx;
  padding: 0 24rpx;
  background-color: #f5f5f5;
  border-radius: 12rpx;
  font-size: 28rpx;
}

.send-code-btn {
  padding: 0 32rpx;
  height: 88rpx;
  background-color: #f5f5f5;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.send-code-btn text {
  font-size: 26rpx;
  color: #999999;
}

.send-code-btn.active {
  background-color: #52c41a;
}

.send-code-btn.active text {
  color: #ffffff;
}

.agree-row {
  display: flex;
  align-items: center;
  gap: 8rpx;
  padding: 16rpx 0;
}

.checkbox {
  width: 36rpx;
  height: 36rpx;
  border: 2rpx solid #cccccc;
  border-radius: 8rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.checkbox.checked {
  background-color: #52c41a;
  border-color: #52c41a;
}

.checkbox text {
  font-size: 24rpx;
  color: #ffffff;
}

.agree-text {
  font-size: 24rpx;
  color: #999999;
}

.agree-link {
  font-size: 24rpx;
  color: #52c41a;
}

.register-btn {
  width: 100%;
  height: 88rpx;
  background-color: #e8f5e9;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 24rpx;
}

.register-btn text {
  font-size: 32rpx;
  font-weight: bold;
  color: #999999;
}

.register-btn.active {
  background-color: #52c41a;
}

.register-btn.active text {
  color: #ffffff;
}
</style>
