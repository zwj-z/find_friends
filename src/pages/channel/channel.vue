<template>
  <view class="container">
    <view class="header">
      <view class="back-btn" @click="goBack">
        <text>‹</text>
      </view>
      <text class="header-title">{{ channelName }}</text>
      <view class="publish-btn" @click="goToPublish">
        <text>发布</text>
      </view>
    </view>

    <scroll-view class="content" scroll-y>
      <view class="filter-bar">
        <view 
          v-for="filter in filters" 
          :key="filter.value"
          class="filter-item"
          :class="{ active: currentFilter === filter.value }"
          @click="currentFilter = filter.value"
        >
          <text>{{ filter.label }}</text>
        </view>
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
          </view>
          <text class="post-title">{{ post.title }}</text>
          <text class="post-content">{{ post.content }}</text>
          <view v-if="post.images.length > 0" class="post-images">
            <image 
              v-for="(img, index) in post.images" 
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

      <view v-if="filteredPosts.length === 0" class="empty-state">
        <text class="empty-icon">📭</text>
        <text class="empty-text">暂无相关帖子</text>
        <view class="empty-btn" @click="goToPublish">
          <text>发布第一个帖子</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { mockPosts, type Post } from '@/data/mockData'

const channelId = ref('')
const channelName = ref('')
const currentFilter = ref('latest')

const filters = [
  { label: '最新', value: 'latest' },
  { label: '最热', value: 'hot' }
]

const posts = ref<Post[]>([])

onLoad((options: any) => {
  channelId.value = options?.id || ''
  channelName.value = options?.name ? decodeURIComponent(options.name) : ''
  posts.value = mockPosts.filter(p => p.category === channelId.value)
})

const filteredPosts = computed(() => {
  const result = [...posts.value]
  if (currentFilter.value === 'hot') {
    return result.sort((a, b) => b.likes - a.likes)
  }
  return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
})

const goBack = () => {
  uni.navigateBack()
}

const goToDetail = (postId: string) => {
  uni.navigateTo({
    url: `/pages/postDetail/postDetail?id=${postId}`
  })
}

const goToPublish = () => {
  uni.navigateTo({
    url: `/pages/publish/publish?category=${channelId.value}`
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

.publish-btn {
  padding: 16rpx 32rpx;
  background-color: #52c41a;
  border-radius: 32rpx;
}

.publish-btn text {
  font-size: 26rpx;
  color: #ffffff;
}

.content {
  height: calc(100vh - 150rpx);
}

.filter-bar {
  display: flex;
  gap: 32rpx;
  padding: 24rpx 32rpx;
  background-color: #ffffff;
  margin-bottom: 24rpx;
}

.filter-item {
  padding: 16rpx 32rpx;
  border-radius: 32rpx;
  background-color: #f5f5f5;
}

.filter-item text {
  font-size: 26rpx;
  color: #666666;
}

.filter-item.active {
  background-color: #52c41a;
}

.filter-item.active text {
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
}

.post-content {
  font-size: 26rpx;
  color: #666666;
  line-height: 1.6;
  margin-bottom: 16rpx;
}

.post-images {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
  margin-bottom: 16rpx;
}

.post-image {
  width: calc(50% - 6rpx);
  height: 280rpx;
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

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 120rpx 32rpx;
}

.empty-icon {
  font-size: 120rpx;
  margin-bottom: 24rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #999999;
  margin-bottom: 32rpx;
}

.empty-btn {
  padding: 20rpx 48rpx;
  background-color: #52c41a;
  border-radius: 32rpx;
}

.empty-btn text {
  font-size: 28rpx;
  color: #ffffff;
}
</style>
