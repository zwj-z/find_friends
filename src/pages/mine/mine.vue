<template>
  <view class="container">
    <view class="header" :style="{ background: headerGradient }">
      <view class="user-card">
        <view class="avatar" @click="goToProfile">
          <text>👤</text>
        </view>
        <view class="user-info">
          <text class="user-name">{{ user.nickname }}</text>
          <text class="user-signature">{{ user.signature }}</text>
        </view>
        <view class="edit-btn" @click="goToProfile">
          <text>编辑</text>
        </view>
      </view>
      
      <view class="stats-row">
        <view class="stat-item">
          <text class="stat-value">{{ myPosts.length }}</text>
          <text class="stat-label">发布</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">{{ likedPosts.length }}</text>
          <text class="stat-label">点赞</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">{{ myComments.length }}</text>
          <text class="stat-label">评论</text>
        </view>
      </view>
    </view>

    <view class="content">
      <view class="menu-section">
        <view class="menu-item" @click="goToMyPosts">
          <view class="menu-icon">📝</view>
          <text class="menu-text">我的发布</text>
          <text class="menu-arrow">›</text>
        </view>
        <view class="menu-item" @click="goToMyInteractions">
          <view class="menu-icon">💬</view>
          <text class="menu-text">我的互动</text>
          <text class="menu-arrow">›</text>
        </view>
        <view class="menu-item" @click="goToChats">
          <view class="menu-icon">💌</view>
          <text class="menu-text">消息</text>
          <view v-if="unreadCount > 0" class="badge">{{ unreadCount }}</view>
          <text class="menu-arrow">›</text>
        </view>
      </view>

      <view class="menu-section">
        <view class="menu-item" @click="handleSetting">
          <view class="menu-icon">⚙️</view>
          <text class="menu-text">设置</text>
          <text class="menu-arrow">›</text>
        </view>
        <view class="menu-item" @click="handleHelp">
          <view class="menu-icon">❓</view>
          <text class="menu-text">帮助与反馈</text>
          <text class="menu-arrow">›</text>
        </view>
        <view class="menu-item" @click="handleAbout">
          <view class="menu-icon">ℹ️</view>
          <text class="menu-text">关于我们</text>
          <text class="menu-arrow">›</text>
        </view>
      </view>

      <view v-if="!isLoggedIn" class="auth-section">
        <view class="auth-btn" @click="goToLogin">
          <text>登录 / 注册</text>
        </view>
      </view>

      <view v-if="isLoggedIn" class="logout-section">
        <view class="logout-btn" @click="handleLogout">
          <text>退出登录</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { currentUser, mockPosts, mockComments, mockMessages } from '@/data/mockData'

const user = ref(currentUser)
const isLoggedIn = ref(true)

const headerGradient = 'linear-gradient(135deg, #52c41a 0%, #73d13d 100%)'

const myPosts = computed(() => {
  return mockPosts.filter(p => p.userId === user.value.id)
})

const likedPosts = computed(() => {
  return mockPosts.filter(p => p.liked)
})

const myComments = computed(() => {
  return mockComments.filter(c => c.userId === user.value.id)
})

const unreadCount = computed(() => {
  return mockMessages.filter(m => m.unread).length
})

const goToProfile = () => {
  uni.navigateTo({
    url: '/pages/profile/profile'
  })
}

const goToMyPosts = () => {
  uni.navigateTo({
    url: '/pages/myPosts/myPosts'
  })
}

const goToMyInteractions = () => {
  uni.navigateTo({
    url: '/pages/myInteractions/myInteractions'
  })
}

const goToChats = () => {
  uni.showToast({
    title: '消息列表开发中',
    icon: 'none'
  })
}

const goToLogin = () => {
  uni.navigateTo({
    url: '/pages/login/login'
  })
}

const handleLogout = () => {
  uni.showModal({
    title: '提示',
    content: '确定要退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        isLoggedIn.value = false
        uni.showToast({
          title: '退出成功',
          icon: 'success'
        })
      }
    }
  })
}

const handleSetting = () => {
  uni.showToast({
    title: '设置页面开发中',
    icon: 'none'
  })
}

const handleHelp = () => {
  uni.showToast({
    title: '帮助页面开发中',
    icon: 'none'
  })
}

const handleAbout = () => {
  uni.showModal({
    title: '搭子圈 v1.0',
    content: '一款寻找志同道合朋友的社交小程序',
    showCancel: false
  })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.header {
  padding: 60rpx 32rpx 48rpx;
}

.user-card {
  display: flex;
  align-items: center;
  gap: 24rpx;
  margin-bottom: 40rpx;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  background-color: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56rpx;
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 36rpx;
  font-weight: bold;
  color: #ffffff;
  display: block;
  margin-bottom: 8rpx;
}

.user-signature {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
}

.edit-btn {
  padding: 16rpx 32rpx;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 32rpx;
}

.edit-btn text {
  font-size: 26rpx;
  color: #ffffff;
}

.stats-row {
  display: flex;
  align-items: center;
  justify-content: space-around;
  background-color: rgba(255, 255, 255, 0.15);
  border-radius: 16rpx;
  padding: 32rpx 0;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 40rpx;
  font-weight: bold;
  color: #ffffff;
}

.stat-label {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 8rpx;
}

.stat-divider {
  width: 2rpx;
  height: 60rpx;
  background-color: rgba(255, 255, 255, 0.3);
}

.content {
  padding: 32rpx;
}

.menu-section {
  background-color: #ffffff;
  border-radius: 16rpx;
  margin-bottom: 24rpx;
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 32rpx;
  position: relative;
}

.menu-item:not(:last-child)::after {
  content: '';
  position: absolute;
  left: 32rpx;
  right: 32rpx;
  bottom: 0;
  height: 2rpx;
  background-color: #f5f5f5;
}

.menu-icon {
  font-size: 40rpx;
  margin-right: 24rpx;
}

.menu-text {
  flex: 1;
  font-size: 30rpx;
  color: #333333;
}

.menu-arrow {
  font-size: 32rpx;
  color: #cccccc;
}

.badge {
  position: absolute;
  right: 100rpx;
  min-width: 36rpx;
  height: 36rpx;
  background-color: #ff4d4f;
  border-radius: 18rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20rpx;
  color: #ffffff;
  padding: 0 8rpx;
}

.auth-section {
  padding: 32rpx 0;
}

.auth-btn {
  background-color: #52c41a;
  border-radius: 40rpx;
  padding: 24rpx;
  text-align: center;
}

.auth-btn text {
  font-size: 30rpx;
  color: #ffffff;
}

.logout-section {
  padding: 32rpx 0;
}

.logout-btn {
  background-color: #ffffff;
  border-radius: 40rpx;
  padding: 24rpx;
  text-align: center;
  border: 2rpx solid #eeeeee;
}

.logout-btn text {
  font-size: 30rpx;
  color: #999999;
}
</style>
