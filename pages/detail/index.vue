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

			<view v-if="sections.length" class="sections">
				<view v-for="(section, index) in sections" :key="index" class="section">
					<text v-if="section.title" class="section-title">{{ section.title }}</text>
					<text
						v-for="(paragraph, pIndex) in section.paragraphs || []"
						:key="'p-' + pIndex"
						class="paragraph"
					>{{ paragraph }}</text>
					<view v-if="section.items && section.items.length" class="item-list">
						<text
							v-for="(item, iIndex) in section.items"
							:key="'i-' + iIndex"
							class="item"
						>{{ item }}</text>
					</view>
					<text v-if="section.code" class="code">{{ section.code }}</text>
				</view>
			</view>
			<text v-else class="pending">正文即将补充</text>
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

	const sections = computed(() => {
		return article.value && article.value.sections ? article.value.sections : []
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

	.sections {
		margin-top: 12rpx;
	}

	.section {
		margin-top: 28rpx;
	}

	.section-title {
		display: block;
		font-size: 30rpx;
		font-weight: 700;
		color: #16324f;
	}

	.paragraph {
		display: block;
		margin-top: 12rpx;
		font-size: 28rpx;
		line-height: 1.7;
		color: #3d4f5f;
	}

	.item-list {
		margin-top: 8rpx;
	}

	.item {
		display: block;
		margin-top: 10rpx;
		padding-left: 20rpx;
		font-size: 26rpx;
		line-height: 1.7;
		color: #3d4f5f;
	}

	.code {
		display: block;
		margin-top: 16rpx;
		padding: 20rpx;
		border-radius: 12rpx;
		font-size: 22rpx;
		line-height: 1.6;
		color: #16324f;
		background: #f4f7fb;
		white-space: pre-wrap;
		word-break: break-all;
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
