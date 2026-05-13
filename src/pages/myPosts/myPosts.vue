<template>
  <view class="container">
    <view class="header">
      <view class="back-btn" @click="goBack">
        <text>‹</text>
      </view>
      <text class="header-title">我的发布</text>
      <view class="placeholder"></view>
    </view>

    <scroll-view class="content" scroll-y>
      <view v-if="myPosts.length > 0" class="post-list">
        <view 
          v-for="post in myPosts" 
          :key="post.id" 
          class="post-card"
          @click="goToDetail(post.id)"
        >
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
            <text class="post-time">{{ post.createdAt }}</text>
            <view class="post-stats">
              <text class="stat-item">❤️ {{ post.likes }}</text>
              <text class="stat-item">💬 {{ post.comments }}</text>
            </view>
          </view>
          <view class="post-actions">
            <view class="action-btn" @click.stop="handleEdit(post)">
              <text>编辑</text>
            </view>
            <view class="action-btn delete" @click.stop="handleDelete(post)">
              <text>删除</text>
            </view>
          </view>
        </view>
      </view>

      <view v-else class="empty-state">
        <text class="empty-icon">📝</text>
        <text class="empty-text">还没有发布过帖子</text>
        <view class="empty-btn" @click="goToPublish">
          <text>去发布</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { mockPosts, currentUser, type Post } from '@/data/mockData'

const myPosts = computed(() => {
  return mockPosts.filter(p => p.userId === currentUser.id)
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
    url: '/pages/publish/publish'
  })
}

const handleEdit = (post: Post) => {
  uni.showToast({
    title: '编辑功能开发中',
    icon: 'none'
  })
}

const handleDelete = (post: Post) => {
  uni.showModal({
    title: '提示',
    content: '确定要删除这篇帖子吗？',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({
          title: '删除成功',
          icon: 'success'
        })
      }
    }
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

.placeholder {
  width: 64rpx;
}

.content {
  height: calc(100vh - 150rpx);
  padding: 24rpx 32rpx;
}

.post-list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.post-card {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
}

.post-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 12rpx;
  display: block;
}

.post-content {
  font-size: 26rpx;
  color: #666666;
  line-height: 1.6;
  margin-bottom: 16rpx;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-images {
  display: flex;
  gap: 12rpx;
  margin-bottom: 16rpx;
}

.post-image {
  width: calc(33.33% - 8rpx);
  height: 180rpx;
  border-radius: 12rpx;
}

.post-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
  padding-bottom: 16rpx;
  border-bottom: 2rpx solid #f5f5f5;
}

.post-time {
  font-size: 22rpx;
  color: #999999;
}

.post-stats {
  display: flex;
  gap: 24rpx;
}

.stat-item {
  font-size: 24rpx;
  color: #999999;
}

.post-actions {
  display: flex;
  justify-content: flex-end;
  gap: 32rpx;
}

.action-btn {
  padding: 12rpx 24rpx;
  background-color: #f5f5f5;
  border-radius: 24rpx;
}

.action-btn text {
  font-size: 24rpx;
  color: #666666;
}

.action-btn.delete {
  background-color: #fff2f0;
}

.action-btn.delete text {
  color: #ff4d4f;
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
