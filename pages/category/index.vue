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

<script>
	import { getCategoryById } from '../../data/categories.js'
	import { resolvePageId } from '../../utils/page-query.js'

	export default {
		data() {
			return {
				category: null
			}
		},
		onLoad(query) {
			this.loadCategory(resolvePageId(query))
		},
		onShow() {
			this.loadCategory(resolvePageId())
		},
		mounted() {
			// #ifdef H5
			this._onHashChange = () => {
				this.loadCategory(resolvePageId())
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
			loadCategory(id) {
				const category = getCategoryById(id)
				this.category = category
				if (!category) {
					return
				}
				uni.setNavigationBarTitle({
					title: category.name
				})
				if (!category.children.length) {
					uni.redirectTo({
						url: '/pages/list/index?id=' + category.id
					})
				}
			},
			openChild(item) {
				uni.navigateTo({
					url: '/pages/list/index?id=' + item.id
				})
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
