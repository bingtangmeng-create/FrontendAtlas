import { getCategoryById } from './categories.js'
import { uniappKnowledgeArticles } from './uniapp-knowledge.js'

/**
 * 内容条目约定：
 * {
 *   id: string,
 *   title: string,
 *   categoryId: string,
 *   difficulty: 'easy' | 'medium' | 'hard',
 *   hasBestPractice: boolean,
 *   tags: string[],
 *   summary: string,
 *   sections?: Array<{
 *     title: string,
 *     paragraphs?: string[],
 *     items?: string[],
 *     code?: string
 *   }>
 * }
 */
export const articles = [
	...uniappKnowledgeArticles,
	{
		id: 'interview-jsbridge',
		title: 'JSBridge',
		categoryId: 'interview-jsbridge',
		difficulty: 'medium',
		hasBestPractice: false,
		tags: ['JSBridge', 'H5', 'App'],
		summary: 'Hybrid 场景下，App WebView 与 H5 的通信机制。正文后续补充。'
	},
	{
		id: 'knowledge-jsbridge',
		title: 'JSBridge',
		categoryId: 'knowledge-jsbridge',
		difficulty: 'medium',
		hasBestPractice: false,
		tags: ['JSBridge', 'H5', 'App'],
		summary: '原生 App、WebView 与 H5 之间的 Bridge 通信。正文后续补充。'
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
