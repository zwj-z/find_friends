<template>
  <view class="container">
    <view v-if="post" class="content">
      <view class="post-card">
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
            v-for="(img, index) in post.images" 
            :key="index" 
            :src="img" 
            class="post-image"
            mode="aspectFill"
          />
        </view>
        <view class="post-footer">
          <view class="action-item" @click="handleLike">
            <text class="action-icon">{{ post.liked ? '❤️' : '🤍' }}</text>
            <text class="action-text">{{ post.likes }}</text>
          </view>
          <view class="action-item">
            <text class="action-icon">💬</text>
            <text class="action-text">{{ comments.length }}</text>
          </view>
          <view class="action-item" @click="handleChat">
            <text class="action-icon">💌</text>
            <text class="action-text">私聊</text>
          </view>
        </view>
      </view>

      <view class="comments-section">
        <view class="comments-header">
          <text class="comments-title">评论 ({{ comments.length }})</text>
        </view>
        <view class="comment-list">
          <view 
            v-for="comment in comments" 
            :key="comment.id" 
            class="comment-item"
          >
            <view class="avatar">
              <text>👤</text>
            </view>
            <view class="comment-content">
              <view class="comment-header">
                <text class="comment-name">{{ comment.userName }}</text>
                <text class="comment-time">{{ comment.createdAt }}</text>
              </view>
              <text class="comment-text">{{ comment.content }}</text>
            </view>
          </view>
        </view>
        <view v-if="comments.length === 0" class="empty-comments">
          <text class="empty-text">暂无评论，快来抢沙发~</text>
        </view>
      </view>
    </view>

    <view class="bottom-bar">
      <view class="input-wrapper">
        <input 
          v-model="commentText" 
          class="comment-input" 
          placeholder="写下你的评论..."
          @confirm="submitComment"
        />
        <view class="send-btn" :class="{ active: commentText.trim() }" @click="submitComment">
          <text>发送</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { mockPosts, mockComments, categories, type Post, type Comment } from '@/data/mockData'

const postId = ref('')
const post = ref<Post | null>(null)
const commentText = ref('')

const comments = ref<Comment[]>([])

onLoad((options: any) => {
  postId.value = options?.id || ''
  post.value = mockPosts.find(p => p.id === postId.value) || null
  comments.value = mockComments.filter(c => c.postId === postId.value)
})

const getCategoryName = (categoryId: string) => {
  const category = categories.find(c => c.id === categoryId)
  return category ? category.name : ''
}

const getCategoryColor = (categoryId: string) => {
  const category = categories.find(c => c.id === categoryId)
  return category ? category.color : '#999999'
}

const handleLike = () => {
  if (!post.value) return
  post.value.liked = !post.value.liked
  post.value.likes += post.value.liked ? 1 : -1
  uni.showToast({
    title: post.value.liked ? '点赞成功' : '取消点赞',
    icon: 'none'
  })
}

const handleChat = () => {
  if (!post.value) return
  uni.navigateTo({
    url: `/pages/chat/chat?id=${post.value.userId}&name=${encodeURIComponent(post.value.userName)}`
  })
}

const submitComment = () => {
  if (!commentText.value.trim()) {
    uni.showToast({
      title: '请输入评论内容',
      icon: 'none'
    })
    return
  }

  const newComment: Comment = {
    id: Date.now().toString(),
    postId: postId.value,
    userId: '1',
    userName: '我',
    userAvatar: '',
    content: commentText.value,
    createdAt: new Date().toLocaleString()
  }

  comments.value.push(newComment)
  commentText.value = ''

  if (post.value) {
    post.value.comments += 1
  }

  uni.showToast({
    title: '评论成功',
    icon: 'success'
  })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 160rpx;
}

.content {
  padding: 24rpx 32rpx;
}

.post-card {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 24rpx;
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
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 16rpx;
}

.post-content {
  font-size: 28rpx;
  color: #666666;
  line-height: 1.8;
  margin-bottom: 24rpx;
}

.post-images {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
  margin-bottom: 24rpx;
}

.post-image {
  width: 100%;
  height: 400rpx;
  border-radius: 16rpx;
}

.post-footer {
  display: flex;
  gap: 64rpx;
}

.action-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.action-icon {
  font-size: 32rpx;
}

.action-text {
  font-size: 26rpx;
  color: #999999;
}

.comments-section {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
}

.comments-header {
  margin-bottom: 24rpx;
}

.comments-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333333;
}

.comment-list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.comment-item {
  display: flex;
  gap: 16rpx;
}

.comment-content {
  flex: 1;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8rpx;
}

.comment-name {
  font-size: 26rpx;
  font-weight: bold;
  color: #333333;
}

.comment-time {
  font-size: 22rpx;
  color: #999999;
}

.comment-text {
  font-size: 26rpx;
  color: #666666;
  line-height: 1.6;
}

.empty-comments {
  padding: 48rpx 0;
  text-align: center;
}

.empty-text {
  font-size: 26rpx;
  color: #999999;
}

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 24rpx 32rpx;
  padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
  background-color: #ffffff;
  border-top: 2rpx solid #f0f0f0;
}

.input-wrapper {
  display: flex;
  gap: 16rpx;
}

.comment-input {
  flex: 1;
  height: 80rpx;
  padding: 0 24rpx;
  background-color: #f5f5f5;
  border-radius: 40rpx;
  font-size: 28rpx;
}

.send-btn {
  padding: 0 32rpx;
  height: 80rpx;
  background-color: #e8f5e9;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.send-btn text {
  font-size: 28rpx;
  color: #999999;
}

.send-btn.active {
  background-color: #52c41a;
}

.send-btn.active text {
  color: #ffffff;
}
</style>
