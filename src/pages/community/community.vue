<template>
  <view class="container">
    <view class="header">
      <view class="search-bar" @click="handleSearch">
        <text class="search-icon">🔍</text>
        <text class="search-placeholder">搜索帖子、用户...</text>
      </view>
    </view>

    <scroll-view class="content" scroll-y>
      <view class="tabs">
        <scroll-view scroll-x class="tabs-scroll">
          <view class="tabs-inner">
            <view 
              v-for="tab in tabs" 
              :key="tab.value"
              class="tab-item"
              :class="{ active: currentTab === tab.value }"
              @click="currentTab = tab.value"
            >
              <text>{{ tab.label }}</text>
            </view>
          </view>
        </scroll-view>
      </view>

      <view class="post-list">
        <view 
          v-for="post in filteredPosts" 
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
            <view class="category-tag" :style="{ background: getCategoryColor(post.category) + '15', color: getCategoryColor(post.category) }">
              <text>{{ getCategoryName(post.category) }}</text>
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
            <view v-if="post.images.length > 3" class="image-count">
              <text>+{{ post.images.length - 3 }}</text>
            </view>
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
    </scroll-view>

    <view class="fab" @click="goToPublish">
      <text class="fab-icon">+</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { categories, mockPosts, type Post } from '@/data/mockData'

const currentTab = ref('all')

const tabs = [
  { label: '全部', value: 'all' },
  ...categories.map(c => ({ label: c.name, value: c.id }))
]

const posts = ref<Post[]>(mockPosts)

const filteredPosts = computed(() => {
  if (currentTab.value === 'all') {
    return posts.value
  }
  return posts.value.filter(p => p.category === currentTab.value)
})

const getCategoryName = (categoryId: string) => {
  const category = categories.find(c => c.id === categoryId)
  return category ? category.name : ''
}

const getCategoryColor = (categoryId: string) => {
  const category = categories.find(c => c.id === categoryId)
  return category ? category.color : '#999999'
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
  padding: 60rpx 32rpx 24rpx;
  background-color: #ffffff;
}

.search-bar {
  display: flex;
  align-items: center;
  gap: 16rpx;
  padding: 20rpx 24rpx;
  background-color: #f5f5f5;
  border-radius: 40rpx;
}

.search-icon {
  font-size: 28rpx;
}

.search-placeholder {
  font-size: 26rpx;
  color: #999999;
}

.content {
  height: calc(100vh - 200rpx);
}

.tabs {
  background-color: #ffffff;
  padding: 16rpx 0;
  margin-bottom: 24rpx;
}

.tabs-scroll {
  white-space: nowrap;
}

.tabs-inner {
  display: inline-flex;
  gap: 24rpx;
  padding: 0 32rpx;
}

.tab-item {
  padding: 16rpx 32rpx;
  border-radius: 32rpx;
  background-color: #f5f5f5;
}

.tab-item text {
  font-size: 26rpx;
  color: #666666;
}

.tab-item.active {
  background-color: #52c41a;
}

.tab-item.active text {
  color: #ffffff;
}

.post-list {
  padding: 0 32rpx;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.post-card {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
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
  flex: 1;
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

.category-tag {
  padding: 8rpx 16rpx;
  border-radius: 16rpx;
}

.category-tag text {
  font-size: 22rpx;
}

.post-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 12rpx;
}

.post-content {
  font-size: 26rpx;
  color: #666666;
  line-height: 1.6;
  margin-bottom: 16rpx;
}

.post-images {
  display: flex;
  gap: 12rpx;
  margin-bottom: 16rpx;
  position: relative;
}

.post-image {
  width: calc(33.33% - 8rpx);
  height: 200rpx;
  border-radius: 12rpx;
}

.image-count {
  position: absolute;
  right: 12rpx;
  bottom: 0;
  width: calc(33.33% - 8rpx);
  height: 200rpx;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-count text {
  font-size: 32rpx;
  color: #ffffff;
  font-weight: bold;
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
