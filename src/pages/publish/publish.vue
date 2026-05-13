<template>
  <view class="container">
    <view class="header">
      <view class="back-btn" @click="goBack">
        <text>‹</text>
      </view>
      <text class="header-title">发布帖子</text>
      <view class="submit-btn" :class="{ active: canSubmit }" @click="submitPost">
        <text>发布</text>
      </view>
    </view>

    <scroll-view class="content" scroll-y>
      <view class="form-section">
        <view class="form-item">
          <text class="form-label">选择频道</text>
          <view class="category-options">
            <view 
              v-for="category in categories" 
              :key="category.id"
              class="category-option"
              :class="{ active: selectedCategory === category.id }"
              :style="selectedCategory === category.id ? { background: category.color, borderColor: category.color } : {}"
              @click="selectedCategory = category.id"
            >
              <text>{{ category.icon }} {{ category.name }}</text>
            </view>
          </view>
        </view>

        <view class="form-item">
          <text class="form-label">标题</text>
          <input 
            v-model="title" 
            class="form-input" 
            placeholder="请输入帖子标题"
            maxlength="50"
          />
          <text class="input-count">{{ title.length }}/50</text>
        </view>

        <view class="form-item">
          <text class="form-label">内容</text>
          <textarea 
            v-model="content" 
            class="form-textarea" 
            placeholder="分享你的想法..."
            :maxlength="500"
            :auto-height="true"
          />
          <text class="input-count">{{ content.length }}/500</text>
        </view>

        <view class="form-item">
          <text class="form-label">添加图片</text>
          <view class="image-upload">
            <view 
              v-for="(img, index) in images" 
              :key="index" 
              class="image-item"
            >
              <image :src="img" class="preview-image" mode="aspectFill" />
              <view class="delete-btn" @click="removeImage(index)">
                <text>×</text>
              </view>
            </view>
            <view v-if="images.length < 9" class="upload-btn" @click="chooseImage">
              <text class="upload-icon">+</text>
              <text class="upload-text">添加图片</text>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { categories } from '@/data/mockData'

const selectedCategory = ref('')
const title = ref('')
const content = ref('')
const images = ref<string[]>([])

onLoad((options: any) => {
  if (options?.category) {
    selectedCategory.value = options.category
  }
})

const canSubmit = computed(() => {
  return selectedCategory.value && title.value.trim() && content.value.trim()
})

const goBack = () => {
  uni.showModal({
    title: '提示',
    content: '确定要放弃发布吗？',
    success: (res) => {
      if (res.confirm) {
        uni.navigateBack()
      }
    }
  })
}

const chooseImage = () => {
  uni.chooseImage({
    count: 9 - images.value.length,
    success: (res) => {
      images.value = [...images.value, ...res.tempFilePaths]
    }
  })
}

const removeImage = (index: number) => {
  images.value.splice(index, 1)
}

const submitPost = () => {
  if (!canSubmit.value) {
    uni.showToast({
      title: '请填写完整信息',
      icon: 'none'
    })
    return
  }

  uni.showLoading({
    title: '发布中...'
  })

  setTimeout(() => {
    uni.hideLoading()
    uni.showToast({
      title: '发布成功',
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

.submit-btn {
  padding: 16rpx 32rpx;
  background-color: #e8f5e9;
  border-radius: 32rpx;
}

.submit-btn text {
  font-size: 26rpx;
  color: #999999;
}

.submit-btn.active {
  background-color: #52c41a;
}

.submit-btn.active text {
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

.category-options {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.category-option {
  padding: 16rpx 24rpx;
  background-color: #f5f5f5;
  border: 2rpx solid #f0f0f0;
  border-radius: 32rpx;
}

.category-option text {
  font-size: 26rpx;
  color: #666666;
}

.category-option.active {
  border-width: 2rpx;
  border-style: solid;
}

.category-option.active text {
  color: #ffffff;
}

.form-input {
  width: 100%;
  height: 80rpx;
  padding: 0 24rpx;
  background-color: #f5f5f5;
  border-radius: 12rpx;
  font-size: 28rpx;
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

.image-upload {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.image-item {
  position: relative;
  width: calc(33.33% - 12rpx);
  height: 200rpx;
}

.preview-image {
  width: 100%;
  height: 100%;
  border-radius: 12rpx;
}

.delete-btn {
  position: absolute;
  top: -12rpx;
  right: -12rpx;
  width: 40rpx;
  height: 40rpx;
  background-color: #ff4d4f;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.delete-btn text {
  font-size: 32rpx;
  color: #ffffff;
  line-height: 1;
}

.upload-btn {
  width: calc(33.33% - 12rpx);
  height: 200rpx;
  background-color: #f5f5f5;
  border-radius: 12rpx;
  border: 2rpx dashed #cccccc;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
}

.upload-icon {
  font-size: 48rpx;
  color: #cccccc;
}

.upload-text {
  font-size: 24rpx;
  color: #999999;
}
</style>
