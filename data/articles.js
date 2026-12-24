import { getCategoryById } from './categories.js'

/**
 * 内容条目约定：
 * {
 *   id: string,
 *   title: string,
 *   categoryId: string,
 *   difficulty: 'easy' | 'medium' | 'hard',
 *   hasBestPractice: boolean,
 *   tags: string[],
 *   summary: string
 * }
 */
export const articles = [
	{
		id: 'interview-app-jsbridge',
		title: 'JSBridge',
		categoryId: 'interview-app',
		difficulty: 'medium',
		hasBestPractice: false,
		tags: ['H5', 'uni-app', 'App'],
		summary: 'Hybrid 场景下，App WebView 与 H5 的通信机制。正文后续补充。'
	},
	{
		id: 'knowledge-app-jsbridge',
		title: 'JSBridge',
		categoryId: 'knowledge-app',
		difficulty: 'medium',
		hasBestPractice: false,
		tags: ['H5', 'uni-app', 'App'],
		summary: '原生 App、uni-app 与 H5 之间的 Bridge 通信。正文后续补充。'
	}
]

export function getArticlesByQuery(category) {
	if (!category) {
		return []
	}
	if (category.queryType === 'difficulty') {
		return articles.filter((item) => item.difficulty === category.difficulty)
	}
	if (category.queryType === 'bestPractice') {
		return articles.filter((item) => item.hasBestPractice)
	}
	return articles.filter((item) => item.categoryId === category.id)
}

export function getArticleById(id) {
	if (!id) {
		return null
	}
	return articles.find((item) => item.id === id) || null
}

export function getArticleCategoryName(article) {
	const category = getCategoryById(article.categoryId)
	return category ? category.name : ''
}
