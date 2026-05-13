<template>
  <view class="container">
    <view class="header">
      <view class="logo">
        <text class="logo-icon">🧑‍🤝‍🧑</text>
        <text class="logo-text">搭子圈</text>
      </view>
      <view class="search-btn" @click="handleSearch">
        <text class="search-icon">🔍</text>
      </view>
    </view>

    <view class="banner">
      <swiper class="banner-swiper" indicator-dots autoplay circular>
        <swiper-item v-for="(item, index) in banners" :key="index">
          <view class="banner-item" :style="{ background: item.bgColor }">
            <text class="banner-text">{{ item.text }}</text>
          </view>
        </swiper-item>
      </swiper>
    </view>

    <view class="section">
      <view class="section-header">
        <text class="section-title">搭子频道</text>
        <text class="section-more">查看全部 ›</text>
      </view>
      <view class="category-grid">
        <view 
          v-for="category in categories" 
          :key="category.id" 
          class="category-card"
          @click="goToChannel(category.id, category.name)"
        >
          <view class="category-icon" :style="{ background: category.color + '15' }">
            <text>{{ category.icon }}</text>
          </view>
          <text class="category-name">{{ category.name }}</text>
        </view>
      </view>
    </view>

    <view class="section">
      <view class="section-header">
        <text class="section-title">热门帖子</text>
        <text class="section-more">更多 ›</text>
      </view>
      <view class="post-list">
        <view 
          v-for="post in hotPosts" 
          :key="post.id" 
          class="post-card"
          @click="goToDetail(post.id)"
        >
          <view class="post-header">
            <view class="avatar">
              <text>👤</text>
            </view>
            <view class="user-info">
              <text class="user-name">{{ post.userName }}</text>
              <text class="post-time">{{ post.createdAt }}</text>
            </view>
          </view>
          <text class="post-title">{{ post.title }}</text>
          <text class="post-content">{{ post.content }}</text>
          <view v-if="post.images.length > 0" class="post-images">
            <image 
              v-for="(img, index) in post.images.slice(0, 3)" 
              :key="index" 
              :src="img" 
              class="post-image"
              mode="aspectFill"
            />
          </view>
          <view class="post-footer">
            <view class="action-item" @click.stop="handleLike(post)">
              <text class="action-icon">{{ post.liked ? '❤️' : '🤍' }}</text>
              <text class="action-text">{{ post.likes }}</text>
            </view>
            <view class="action-item" @click.stop="goToDetail(post.id)">
              <text class="action-icon">💬</text>
              <text class="action-text">{{ post.comments }}</text>
            </view>
            <view class="action-item" @click.stop="handleChat(post.userId, post.userName)">
              <text class="action-icon">💌</text>
              <text class="action-text">私聊</text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <view class="fab" @click="goToPublish">
      <text class="fab-icon">+</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { categories, mockPosts, type Post } from '@/data/mockData'

const banners = [
  { text: '找到你的专属搭子', bgColor: 'linear-gradient(135deg, #52c41a 0%, #73d13d 100%)' },
  { text: '分享生活，结识朋友', bgColor: 'linear-gradient(135deg, #1890ff 0%, #40a9ff 100%)' },
  { text: '一起出发，探索世界', bgColor: 'linear-gradient(135deg, #722ed1 0%, #9155fd 100%)' }
]

const posts = ref<Post[]>(mockPosts)

const hotPosts = computed(() => {
  return posts.value.slice(0, 3)
})

const goToChannel = (categoryId: string, categoryName: string) => {
  uni.navigateTo({
    url: `/pages/channel/channel?id=${categoryId}&name=${encodeURIComponent(categoryName)}`
  })
}

const goToDetail = (postId: string) => {
  uni.navigateTo({
    url: `/pages/postDetail/postDetail?id=${postId}`
  })
}

const goToPublish = () => {
  uni.navigateTo({
    url: '/pages/publish/publish'
  })
}

const handleLike = (post: Post) => {
  post.liked = !post.liked
  post.likes += post.liked ? 1 : -1
  uni.showToast({
    title: post.liked ? '点赞成功' : '取消点赞',
    icon: 'none'
  })
}

const handleChat = (userId: string, userName: string) => {
  uni.navigateTo({
    url: `/pages/chat/chat?id=${userId}&name=${encodeURIComponent(userName)}`
  })
}

const handleSearch = () => {
  uni.showToast({
    title: '搜索功能开发中',
    icon: 'none'
  })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 120rpx;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 60rpx 32rpx 32rpx;
  background-color: #ffffff;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.logo-icon {
  font-size: 48rpx;
}

.logo-text {
  font-size: 40rpx;
  font-weight: bold;
  color: #333333;
}

.search-btn {
  width: 72rpx;
  height: 72rpx;
  background-color: #f5f5f5;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.search-icon {
  font-size: 32rpx;
}

.banner {
  padding: 0 32rpx;
  margin-bottom: 32rpx;
}

.banner-swiper {
  height: 200rpx;
  border-radius: 24rpx;
  overflow: hidden;
}

.banner-item {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.banner-text {
  font-size: 36rpx;
  font-weight: bold;
  color: #ffffff;
}

.section {
  background-color: #ffffff;
  margin-bottom: 24rpx;
  padding: 24rpx 32rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
}

.section-more {
  font-size: 26rpx;
  color: #999999;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24rpx;
}

.category-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;
}

.category-icon {
  width: 100rpx;
  height: 100rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48rpx;
}

.category-name {
  font-size: 24rpx;
  color: #666666;
}

.post-list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.post-card {
  background-color: #fafafa;
  border-radius: 16rpx;
  padding: 24rpx;
}

.post-header {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 16rpx;
}

.avatar {
  width: 72rpx;
  height: 72rpx;
  background-color: #e8f5e9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
}

.user-info {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-size: 28rpx;
  font-weight: bold;
  color: #333333;
}

.post-time {
  font-size: 22rpx;
  color: #999999;
}

.post-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 12rpx;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-content {
  font-size: 26rpx;
  color: #666666;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 16rpx;
}

.post-images {
  display: flex;
  gap: 12rpx;
  margin-bottom: 16rpx;
}

.post-image {
  width: 180rpx;
  height: 180rpx;
  border-radius: 12rpx;
}

.post-footer {
  display: flex;
  gap: 48rpx;
}

.action-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.action-icon {
  font-size: 28rpx;
}

.action-text {
  font-size: 24rpx;
  color: #999999;
}

.fab {
  position: fixed;
  right: 40rpx;
  bottom: 180rpx;
  width: 100rpx;
  height: 100rpx;
  background-color: #52c41a;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(82, 196, 26, 0.4);
}

.fab-icon {
  font-size: 56rpx;
  color: #ffffff;
  font-weight: bold;
}
</style>
