<template>
  <view class="container">
    <view class="header">
      <view class="back-btn" @click="goBack">
        <text>‹</text>
      </view>
      <text class="header-title">我的互动</text>
      <view class="placeholder"></view>
    </view>

    <view class="tabs">
      <view 
        v-for="tab in tabs" 
        :key="tab.value"
        class="tab-item"
        :class="{ active: currentTab === tab.value }"
        @click="currentTab = tab.value"
      >
        <text>{{ tab.label }}</text>
        <view v-if="tab.count > 0" class="tab-badge">{{ tab.count }}</view>
      </view>
    </view>

    <scroll-view class="content" scroll-y>
      <view v-if="currentTab === 'likes'" class="interaction-list">
        <view 
          v-for="post in likedPosts" 
          :key="post.id" 
          class="interaction-item"
          @click="goToDetail(post.id)"
        >
          <view class="avatar">
            <text>👤</text>
          </view>
          <view class="interaction-content">
            <text class="user-name">{{ post.userName }}</text>
            <text class="interaction-text">赞了你的帖子</text>
            <text class="post-title">{{ post.title }}</text>
            <text class="interaction-time">{{ post.createdAt }}</text>
          </view>
        </view>
        <view v-if="likedPosts.length === 0" class="empty-state">
          <text class="empty-icon">❤️</text>
          <text class="empty-text">还没有点赞</text>
        </view>
      </view>

      <view v-if="currentTab === 'comments'" class="interaction-list">
        <view 
          v-for="comment in myComments" 
          :key="comment.id" 
          class="interaction-item"
          @click="goToDetail(comment.postId)"
        >
          <view class="avatar">
            <text>👤</text>
          </view>
          <view class="interaction-content">
            <text class="user-name">{{ comment.userName }}</text>
            <text class="interaction-text">评论了你的帖子：{{ comment.content }}</text>
            <text class="interaction-time">{{ comment.createdAt }}</text>
          </view>
        </view>
        <view v-if="myComments.length === 0" class="empty-state">
          <text class="empty-icon">💬</text>
          <text class="empty-text">还没有评论互动</text>
        </view>
      </view>

      <view v-if="currentTab === 'replies'" class="interaction-list">
        <view 
          v-for="(reply, index) in replies" 
          :key="index" 
          class="interaction-item"
          @click="goToDetail(reply.postId)"
        >
          <view class="avatar">
            <text>👤</text>
          </view>
          <view class="interaction-content">
            <text class="user-name">{{ reply.userName }}</text>
            <text class="interaction-text">回复了你的评论：{{ reply.content }}</text>
            <text class="interaction-time">{{ reply.time }}</text>
          </view>
        </view>
        <view v-if="replies.length === 0" class="empty-state">
          <text class="empty-icon">🔄</text>
          <text class="empty-text">还没有回复互动</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { mockPosts, mockComments, currentUser, type Post, type Comment } from '@/data/mockData'

const currentTab = ref('likes')

interface Reply {
  postId: string
  userName: string
  content: string
  time: string
}

const replies: Reply[] = [
  { postId: '1', userName: '美食达人', content: '好的，我们周末见！', time: '2024-01-15 11:30' },
  { postId: '2', userName: '学霸君', content: '一起加油！', time: '2024-01-14 21:00' }
]

const tabs = computed(() => [
  { label: '点赞', value: 'likes', count: likedPosts.value.length },
  { label: '评论', value: 'comments', count: myComments.value.length },
  { label: '回复', value: 'replies', count: replies.length }
])

const likedPosts = computed(() => {
  return mockPosts.filter(p => p.liked)
})

const myComments = computed(() => {
  return mockComments.filter(c => c.userId !== currentUser.id)
})

const goBack = () => {
  uni.navigateBack()
}

const goToDetail = (postId: string) => {
  uni.navigateTo({
    url: `/pages/postDetail/postDetail?id=${postId}`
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

.tabs {
  display: flex;
  background-color: #ffffff;
  padding: 0 32rpx;
  border-bottom: 2rpx solid #f5f5f5;
}

.tab-item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  padding: 24rpx 0;
  position: relative;
}

.tab-item text {
  font-size: 28rpx;
  color: #666666;
}

.tab-item.active text {
  color: #52c41a;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 48rpx;
  height: 6rpx;
  background-color: #52c41a;
  border-radius: 3rpx;
}

.tab-badge {
  min-width: 32rpx;
  height: 32rpx;
  background-color: #ff4d4f;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20rpx;
  color: #ffffff;
  padding: 0 8rpx;
}

.content {
  height: calc(100vh - 250rpx);
  padding: 24rpx 32rpx;
}

.interaction-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.interaction-item {
  display: flex;
  gap: 16rpx;
  padding: 24rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
}

.avatar {
  width: 72rpx;
  height: 72rpx;
  background-color: #e8f5e9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  flex-shrink: 0;
}

.interaction-content {
  flex: 1;
}

.user-name {
  font-size: 28rpx;
  font-weight: bold;
  color: #333333;
  display: block;
  margin-bottom: 8rpx;
}

.interaction-text {
  font-size: 26rpx;
  color: #666666;
  display: block;
  margin-bottom: 8rpx;
}

.post-title {
  font-size: 26rpx;
  color: #999999;
  display: block;
  margin-bottom: 8rpx;
}

.interaction-time {
  font-size: 22rpx;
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
}
</style>
