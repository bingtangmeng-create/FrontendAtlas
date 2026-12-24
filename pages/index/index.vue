<template>
	<view class="page">
		<view class="hero">
			<text class="hero-kicker">前端知识库</text>
			<text class="hero-title">FrontendAtlas</text>
			<text class="hero-desc">从分类入口进入面试题、知识点与专题内容，兼容微信小程序和 H5。</text>
		</view>

		<view class="section-head">
			<text class="section-title">分类入口</text>
			<text class="section-meta">{{ entries.length }} 个大类</text>
		</view>

		<view class="grid">
			<view
				v-for="item in entries"
				:key="item.id"
				class="card"
				@click="openCategory(item)"
			>
				<view class="card-top">
					<text class="card-index">{{ formatIndex(item) }}</text>
					<text v-if="item.children.length" class="card-count">{{ item.children.length }} 个子类</text>
					<text v-else-if="item.pendingChildren" class="card-count">子类待补充</text>
					<text v-else class="card-count">进入列表</text>
				</view>
				<text class="card-name">{{ item.name }}</text>
				<text class="card-desc">{{ item.desc }}</text>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref } from 'vue'
	import { onLoad } from '@dcloudio/uni-app'
	import { getHomeEntries } from '../../data/categories.js'

	const entries = ref([])

	onLoad(() => {
		entries.value = getHomeEntries()
	})

	function formatIndex(item) {
		const index = entries.value.findIndex((entry) => entry.id === item.id) + 1
		return index < 10 ? '0' + index : String(index)
	}

	function openCategory(item) {
		if (item.children && item.children.length) {
			uni.navigateTo({
				url: '/pages/category/index?id=' + item.id
			})
			return
		}
		uni.navigateTo({
			url: '/pages/list/index?id=' + item.id
		})
	}
</script>

<style>
	.page {
		min-height: 100vh;
		padding: 32rpx 24rpx 48rpx;
		box-sizing: border-box;
		background: #f4f7fb;
	}

	.hero {
		padding: 36rpx 32rpx;
		border-radius: 24rpx;
		background: #16324f;
	}

	.hero-kicker {
		display: block;
		font-size: 24rpx;
		color: #9ec0dc;
		letter-spacing: 2rpx;
	}

	.hero-title {
		display: block;
		margin-top: 12rpx;
		font-size: 48rpx;
		font-weight: 700;
		color: #ffffff;
	}

	.hero-desc {
		display: block;
		margin-top: 16rpx;
		font-size: 26rpx;
		line-height: 1.6;
		color: #d5e4f0;
	}

	.section-head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		margin: 36rpx 8rpx 20rpx;
	}

	.section-title {
		font-size: 32rpx;
		font-weight: 700;
		color: #16324f;
	}

	.section-meta {
		font-size: 24rpx;
		color: #6b7c8d;
	}

	.grid {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
	}

	.card {
		width: 48%;
		margin-bottom: 16rpx;
		padding: 24rpx;
		box-sizing: border-box;
		border-radius: 20rpx;
		background: #ffffff;
	}

	.card-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.card-index {
		font-size: 22rpx;
		font-weight: 700;
		color: #1f6f8b;
	}

	.card-count {
		font-size: 20rpx;
		color: #7b8b99;
	}

	.card-name {
		display: block;
		margin-top: 20rpx;
		font-size: 30rpx;
		font-weight: 700;
		line-height: 1.4;
		color: #16324f;
	}

	.card-desc {
		display: block;
		margin-top: 12rpx;
		font-size: 22rpx;
		line-height: 1.5;
		color: #5d6d7c;
	}
</style>
