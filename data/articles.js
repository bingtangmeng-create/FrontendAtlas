import { getCategoryById } from './categories.js'

/**
 * 内容条目约定：
 * {
 *   id: string,
 *   title: string,
 *   categoryId: string,
 *   difficulty: 'easy' | 'medium' | 'hard',
 *   hasBestPractice: boolean,
 *   tags: string[]
 * }
 * 正文后续按分类补充，当前保持空列表。
 */
export const articles = []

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

export function getArticleCategoryName(article) {
	const category = getCategoryById(article.categoryId)
	return category ? category.name : ''
}
