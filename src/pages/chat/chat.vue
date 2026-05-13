<template>
  <view class="container">
    <view class="header">
      <view class="back-btn" @click="goBack">
        <text>‹</text>
      </view>
      <view class="user-info">
        <text class="user-name">{{ chatName }}</text>
        <text class="user-status">在线</text>
      </view>
      <view class="more-btn">
        <text>⋯</text>
      </view>
    </view>

    <scroll-view 
      class="chat-content" 
      scroll-y 
      :scroll-into-view="scrollToId"
      scroll-with-animation
    >
      <view 
        v-for="(msg, index) in messages" 
        :key="msg.id"
        :id="'msg-' + msg.id"
        class="message-item"
        :class="{ self: msg.isSelf }"
      >
        <view class="avatar">
          <text>{{ msg.isSelf ? '👤' : '👤' }}</text>
        </view>
        <view class="message-content">
          <text class="message-text">{{ msg.content }}</text>
          <text class="message-time">{{ msg.time }}</text>
        </view>
      </view>
    </scroll-view>

    <view class="bottom-bar">
      <view class="input-wrapper">
        <input 
          v-model="inputText" 
          class="chat-input" 
          placeholder="输入消息..."
          @confirm="sendMessage"
        />
        <view class="send-btn" :class="{ active: inputText.trim() }" @click="sendMessage">
          <text>发送</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

interface Message {
  id: string
  content: string
  time: string
  isSelf: boolean
}

const chatId = ref('')
const chatName = ref('')
const inputText = ref('')
const scrollToId = ref('')

const messages = ref<Message[]>([
  { id: '1', content: '你好！', time: '10:00', isSelf: false },
  { id: '2', content: '你好！有什么事吗？', time: '10:01', isSelf: true },
  { id: '3', content: '我看到你发的旅游帖子，想问问具体情况', time: '10:02', isSelf: false },
  { id: '4', content: '好的，我周末打算去杭州西湖玩两天', time: '10:03', isSelf: true },
  { id: '5', content: '太棒了！我也想去，可以一起吗？', time: '10:04', isSelf: false }
])

onLoad((options: any) => {
  chatId.value = options?.id || ''
  chatName.value = options?.name ? decodeURIComponent(options.name) : '好友'
})

const goBack = () => {
  uni.navigateBack()
}

const sendMessage = () => {
  if (!inputText.value.trim()) return

  const newMessage: Message = {
    id: Date.now().toString(),
    content: inputText.value,
    time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    isSelf: true
  }

  messages.value.push(newMessage)
  inputText.value = ''

  nextTick(() => {
    scrollToId.value = 'msg-' + newMessage.id
  })

  setTimeout(() => {
    const replyMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: '好的，我们可以一起！',
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      isSelf: false
    }
    messages.value.push(replyMessage)
    nextTick(() => {
      scrollToId.value = 'msg-' + replyMessage.id
    })
  }, 1000)
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
  display: flex;
  flex-direction: column;
}

.header {
  display: flex;
  align-items: center;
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

.user-info {
  flex: 1;
  margin-left: 16rpx;
}

.user-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
  display: block;
}

.user-status {
  font-size: 22rpx;
  color: #52c41a;
}

.more-btn {
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  color: #666666;
}

.chat-content {
  flex: 1;
  padding: 24rpx;
}

.message-item {
  display: flex;
  gap: 16rpx;
  margin-bottom: 24rpx;
}

.message-item.self {
  flex-direction: row-reverse;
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

.message-content {
  max-width: 70%;
}

.message-text {
  background-color: #ffffff;
  padding: 20rpx 28rpx;
  border-radius: 24rpx;
  font-size: 28rpx;
  color: #333333;
  line-height: 1.5;
  display: block;
}

.message-item.self .message-text {
  background-color: #52c41a;
  color: #ffffff;
  border-radius: 24rpx;
}

.message-time {
  font-size: 20rpx;
  color: #999999;
  margin-top: 8rpx;
  display: block;
}

.message-item.self .message-time {
  text-align: right;
}

.bottom-bar {
  padding: 24rpx 32rpx;
  padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
  background-color: #ffffff;
  border-top: 2rpx solid #f0f0f0;
}

.input-wrapper {
  display: flex;
  gap: 16rpx;
}

.chat-input {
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
