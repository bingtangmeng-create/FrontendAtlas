<template>
	<view class="page">
		<view v-if="category" class="header">
			<text class="title">{{ category.name }}</text>
			<text class="desc">{{ category.desc }}</text>
		</view>

		<view v-if="category && category.children.length" class="list">
			<view
				v-for="item in category.children"
				:key="item.id"
				class="item"
				@click="openChild(item)"
			>
				<view class="item-main">
					<text class="item-name">{{ item.name }}</text>
					<text v-if="item.desc" class="item-desc">{{ item.desc }}</text>
				</view>
				<text class="item-arrow">进入</text>
			</view>
		</view>

		<view v-else class="empty">
			<text class="empty-text">未找到该分类</text>
		</view>
	</view>
</template>

<script setup>
	import { ref, onMounted, onBeforeUnmount } from 'vue'
	import { onLoad, onShow } from '@dcloudio/uni-app'
	import { getCategoryById } from '../../data/categories.js'
	import { resolvePageId } from '../../utils/page-query.js'

	const category = ref(null)
	let onHashChange = null

	function loadCategory(id) {
		const next = getCategoryById(id)
		category.value = next
		if (!next) {
			return
		}
		uni.setNavigationBarTitle({
			title: next.name
		})
		if (!next.children.length) {
			uni.redirectTo({
				url: '/pages/list/index?id=' + next.id
			})
		}
	}

	function openChild(item) {
		uni.navigateTo({
			url: '/pages/list/index?id=' + item.id
		})
	}

	onLoad((query) => {
		loadCategory(resolvePageId(query))
	})

	onShow(() => {
		loadCategory(resolvePageId())
	})

	onMounted(() => {
		// #ifdef H5
		onHashChange = () => {
			loadCategory(resolvePageId())
		}
		window.addEventListener('hashchange', onHashChange)
		// #endif
	})

	onBeforeUnmount(() => {
		// #ifdef H5
		if (onHashChange) {
			window.removeEventListener('hashchange', onHashChange)
		}
		// #endif
	})
</script>

<style>
	.page {
		min-height: 100vh;
		padding: 32rpx 24rpx 48rpx;
		box-sizing: border-box;
		background: #f4f7fb;
	}

	.header {
		padding: 8rpx 8rpx 24rpx;
	}

	.title {
		display: block;
		font-size: 40rpx;
		font-weight: 700;
		color: #16324f;
	}

	.desc {
		display: block;
		margin-top: 12rpx;
		font-size: 26rpx;
		line-height: 1.6;
		color: #5d6d7c;
	}

	.list {
		display: flex;
		flex-direction: column;
	}

	.item {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 16rpx;
		padding: 28rpx 24rpx;
		border-radius: 20rpx;
		background: #ffffff;
	}

	.item-main {
		flex: 1;
		padding-right: 16rpx;
	}

	.item-name {
		display: block;
		font-size: 30rpx;
		font-weight: 700;
		color: #16324f;
	}

	.item-desc {
		display: block;
		margin-top: 8rpx;
		font-size: 24rpx;
		line-height: 1.5;
		color: #5d6d7c;
	}

	.item-arrow {
		font-size: 24rpx;
		color: #1f6f8b;
	}

	.empty {
		padding: 80rpx 24rpx;
		text-align: center;
	}

	.empty-text {
		font-size: 28rpx;
		color: #7b8b99;
	}
</style>
