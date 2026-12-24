<template>
	<view class="page">
		<view v-if="category" class="header">
			<text class="title">{{ category.name }}</text>
			<text class="desc">{{ headerDesc }}</text>
			<view class="tag-row">
				<text class="tag">难度标签</text>
				<text class="tag">最优解标记</text>
			</view>
		</view>

		<view v-if="articles.length" class="list">
			<view v-for="item in articles" :key="item.id" class="article">
				<text class="article-title">{{ item.title }}</text>
				<view class="article-meta">
					<text v-if="item.difficulty" class="meta-chip">{{ difficultyLabel(item.difficulty) }}</text>
					<text v-if="item.hasBestPractice" class="meta-chip meta-chip-best">最优解</text>
					<text v-if="categoryName(item)" class="meta-text">{{ categoryName(item) }}</text>
				</view>
			</view>
		</view>

		<view v-else class="empty">
			<text class="empty-title">内容即将补充</text>
			<text class="empty-desc">{{ emptyDesc }}</text>
		</view>
	</view>
</template>

<script>
	import { getCategoryById, getDifficultyLabel } from '../../data/categories.js'
	import { getArticlesByQuery, getArticleCategoryName } from '../../data/articles.js'
	import { resolvePageId } from '../../utils/page-query.js'

	export default {
		data() {
			return {
				category: null,
				articles: []
			}
		},
		computed: {
			headerDesc() {
				if (!this.category) {
					return ''
				}
				if (this.category.pendingChildren) {
					return '二级子类待补充，当前先按大类浏览。'
				}
				if (this.category.desc) {
					return this.category.desc
				}
				return '条目将标注难度，并标记是否提供最优解。'
			},
			emptyDesc() {
				if (this.category && this.category.pendingChildren) {
					return '该大类的二级子类确认后，再按子类补充正文。'
				}
				return '后续条目会带上难度，以及是否提供最优解。'
			}
		},
		onLoad(query) {
			this.loadList(resolvePageId(query))
		},
		onShow() {
			this.loadList(resolvePageId())
		},
		mounted() {
			// #ifdef H5
			this._onHashChange = () => {
				this.loadList(resolvePageId())
			}
			window.addEventListener('hashchange', this._onHashChange)
			// #endif
		},
		beforeUnmount() {
			// #ifdef H5
			window.removeEventListener('hashchange', this._onHashChange)
			// #endif
		},
		methods: {
			loadList(id) {
				const category = getCategoryById(id)
				this.category = category
				this.articles = getArticlesByQuery(category)
				if (category) {
					uni.setNavigationBarTitle({
						title: category.name
					})
				}
			},
			difficultyLabel(value) {
				return getDifficultyLabel(value)
			},
			categoryName(article) {
				return getArticleCategoryName(article)
			}
		}
	}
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

	.tag-row {
		display: flex;
		flex-wrap: wrap;
		margin-top: 20rpx;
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

	.list {
		display: flex;
		flex-direction: column;
	}

	.article {
		margin-bottom: 16rpx;
		padding: 28rpx 24rpx;
		border-radius: 20rpx;
		background: #ffffff;
	}

	.article-title {
		display: block;
		font-size: 30rpx;
		font-weight: 700;
		color: #16324f;
	}

	.article-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		margin-top: 16rpx;
	}

	.meta-chip {
		margin-right: 12rpx;
		padding: 4rpx 12rpx;
		border-radius: 8rpx;
		font-size: 22rpx;
		color: #1f6f8b;
		background: #e5f2f6;
	}

	.meta-chip-best {
		color: #0f6b4c;
		background: #e5f6ee;
	}

	.meta-text {
		font-size: 22rpx;
		color: #7b8b99;
	}

	.empty {
		margin-top: 24rpx;
		padding: 64rpx 32rpx;
		border-radius: 20rpx;
		background: #ffffff;
		text-align: center;
	}

	.empty-title {
		display: block;
		font-size: 32rpx;
		font-weight: 700;
		color: #16324f;
	}

	.empty-desc {
		display: block;
		margin-top: 16rpx;
		font-size: 26rpx;
		line-height: 1.6;
		color: #5d6d7c;
	}
</style>
