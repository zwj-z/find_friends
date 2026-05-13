<template>
  <view class="container">
    <view class="header">
      <view class="back-btn" @click="goBack">
        <text>‹</text>
      </view>
      <text class="header-title">编辑资料</text>
      <view class="save-btn" @click="saveProfile">
        <text>保存</text>
      </view>
    </view>

    <scroll-view class="content" scroll-y>
      <view class="form-section">
        <view class="form-item">
          <text class="form-label">头像</text>
          <view class="avatar-row">
            <view class="avatar" @click="chooseAvatar">
              <text>👤</text>
            </view>
            <text class="upload-text">点击更换头像</text>
          </view>
        </view>

        <view class="form-item">
          <text class="form-label">昵称</text>
          <input 
            v-model="user.nickname" 
            class="form-input" 
            placeholder="请输入昵称"
            maxlength="20"
          />
        </view>

        <view class="form-item">
          <text class="form-label">性别</text>
          <view class="gender-options">
            <view 
              class="gender-option"
              :class="{ active: user.gender === 0 }"
              @click="user.gender = 0"
            >
              <text>女</text>
            </view>
            <view 
              class="gender-option"
              :class="{ active: user.gender === 1 }"
              @click="user.gender = 1"
            >
              <text>男</text>
            </view>
            <view 
              class="gender-option"
              :class="{ active: user.gender === -1 }"
              @click="user.gender = -1"
            >
              <text>保密</text>
            </view>
          </view>
        </view>

        <view class="form-item">
          <text class="form-label">年龄</text>
          <input 
            v-model="user.age" 
            class="form-input" 
            placeholder="请输入年龄"
            type="number"
            maxlength="3"
          />
        </view>

        <view class="form-item">
          <text class="form-label">个性签名</text>
          <textarea 
            v-model="user.signature" 
            class="form-textarea" 
            placeholder="介绍一下自己..."
            :maxlength="100"
            :auto-height="true"
          />
          <text class="input-count">{{ user.signature.length }}/100</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { currentUser, type User } from '@/data/mockData'

const user = ref<User>({ ...currentUser })

const goBack = () => {
  uni.navigateBack()
}

const chooseAvatar = () => {
  uni.chooseImage({
    count: 1,
    success: () => {
      uni.showToast({
        title: '头像更换成功',
        icon: 'success'
      })
    }
  })
}

const saveProfile = () => {
  if (!user.value.nickname.trim()) {
    uni.showToast({
      title: '请输入昵称',
      icon: 'none'
    })
    return
  }

  uni.showLoading({
    title: '保存中...'
  })

  setTimeout(() => {
    uni.hideLoading()
    uni.showToast({
      title: '保存成功',
      icon: 'success'
    })
    setTimeout(() => {
      uni.navigateBack()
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

.save-btn {
  padding: 16rpx 32rpx;
  background-color: #52c41a;
  border-radius: 32rpx;
}

.save-btn text {
  font-size: 26rpx;
  color: #ffffff;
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
  margin-bottom: 32rpx;
}

.form-item:last-child {
  margin-bottom: 0;
}

.form-label {
  font-size: 28rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 16rpx;
  display: block;
}

.avatar-row {
  display: flex;
  align-items: center;
  gap: 24rpx;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  background-color: #e8f5e9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56rpx;
}

.upload-text {
  font-size: 28rpx;
  color: #999999;
}

.form-input {
  width: 100%;
  height: 88rpx;
  padding: 0 24rpx;
  background-color: #f5f5f5;
  border-radius: 12rpx;
  font-size: 28rpx;
}

.gender-options {
  display: flex;
  gap: 24rpx;
}

.gender-option {
  flex: 1;
  padding: 24rpx;
  background-color: #f5f5f5;
  border-radius: 12rpx;
  text-align: center;
}

.gender-option text {
  font-size: 28rpx;
  color: #666666;
}

.gender-option.active {
  background-color: #52c41a;
}

.gender-option.active text {
  color: #ffffff;
}

.form-textarea {
  width: 100%;
  padding: 24rpx;
  background-color: #f5f5f5;
  border-radius: 12rpx;
  font-size: 28rpx;
  line-height: 1.6;
}

.input-count {
  font-size: 22rpx;
  color: #999999;
  text-align: right;
  display: block;
  margin-top: 8rpx;
}
</style>
