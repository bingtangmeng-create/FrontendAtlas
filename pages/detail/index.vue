<template>
	<view class="page">
		<view v-if="article" class="card">
			<text class="title">{{ article.title }}</text>
			<view class="meta">
				<text v-if="article.difficulty" class="chip">{{ difficultyLabel(article.difficulty) }}</text>
				<text v-if="article.hasBestPractice" class="chip chip-best">最优解</text>
				<text v-if="categoryName" class="meta-text">{{ categoryName }}</text>
			</view>
			<view v-if="article.tags && article.tags.length" class="tag-row">
				<text v-for="tag in article.tags" :key="tag" class="tag">{{ tag }}</text>
			</view>
			<text class="summary">{{ article.summary }}</text>
			<text class="pending">正文即将补充</text>
		</view>
		<view v-else class="empty">
			<text class="empty-text">未找到该内容</text>
		</view>
	</view>
</template>

<script setup>
	import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
	import { onLoad, onShow } from '@dcloudio/uni-app'
	import { getDifficultyLabel } from '../../data/categories.js'
	import { getArticleById, getArticleCategoryName } from '../../data/articles.js'
	import { resolvePageId } from '../../utils/page-query.js'

	const article = ref(null)
	let onHashChange = null

	const categoryName = computed(() => {
		return article.value ? getArticleCategoryName(article.value) : ''
	})

	function loadArticle(id) {
		const next = getArticleById(id)
		article.value = next
		if (next) {
			uni.setNavigationBarTitle({
				title: next.title
			})
		}
	}

	function difficultyLabel(value) {
		return getDifficultyLabel(value)
	}

	onLoad((query) => {
		loadArticle(resolvePageId(query))
	})

	onShow(() => {
		loadArticle(resolvePageId())
	})

	onMounted(() => {
		// #ifdef H5
		onHashChange = () => {
			loadArticle(resolvePageId())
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

	.card {
		padding: 32rpx 28rpx;
		border-radius: 20rpx;
		background: #ffffff;
	}

	.title {
		display: block;
		font-size: 40rpx;
		font-weight: 700;
		color: #16324f;
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		margin-top: 20rpx;
	}

	.chip {
		margin-right: 12rpx;
		padding: 4rpx 12rpx;
		border-radius: 8rpx;
		font-size: 22rpx;
		color: #1f6f8b;
		background: #e5f2f6;
	}

	.chip-best {
		color: #0f6b4c;
		background: #e5f6ee;
	}

	.meta-text {
		font-size: 22rpx;
		color: #7b8b99;
	}

	.tag-row {
		display: flex;
		flex-wrap: wrap;
		margin-top: 16rpx;
	}

	.tag {
		margin-right: 12rpx;
		margin-bottom: 8rpx;
		padding: 6rpx 16rpx;
		border-radius: 999rpx;
		font-size: 22rpx;
		color: #1f6f8b;
		background: #e5f2f6;
	}

	.summary {
		display: block;
		margin-top: 24rpx;
		font-size: 28rpx;
		line-height: 1.7;
		color: #3d4f5f;
	}

	.pending {
		display: block;
		margin-top: 24rpx;
		font-size: 26rpx;
		color: #7b8b99;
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
