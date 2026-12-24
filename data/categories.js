/**
 * 分类配置：驱动首页入口、子类页和列表页。
 * 内容条目后续挂 categoryId、difficulty、hasBestPractice、tags。
 */

export const DIFFICULTY_OPTIONS = [
	{ value: 'easy', label: '简单' },
	{ value: 'medium', label: '中等' },
	{ value: 'hard', label: '困难' }
]

function createChild(id, name, parentId, extra = {}) {
	return {
		id,
		name,
		desc: extra.desc || '',
		parentId,
		level: 2,
		entry: false,
		queryType: extra.queryType || 'category',
		difficulty: extra.difficulty || '',
		pendingChildren: false,
		children: []
	}
}

export const categoryTree = [
	{
		id: 'interview',
		name: '前端面试题',
		desc: '按技术栈刷题',
		parentId: '',
		level: 1,
		entry: true,
		queryType: 'category',
		pendingChildren: false,
		children: [
			createChild('interview-vue3', 'Vue3', 'interview'),
			createChild('interview-h5', 'H5', 'interview'),
			createChild('interview-mp', '小程序', 'interview'),
			createChild('interview-app', 'App', 'interview', {
				desc: '原生 App 与 uni-app'
			}),
			createChild('interview-react', 'React', 'interview')
		]
	},
	{
		id: 'knowledge',
		name: '前端知识点',
		desc: '按技术栈系统学习',
		parentId: '',
		level: 1,
		entry: true,
		queryType: 'category',
		pendingChildren: false,
		children: [
			createChild('knowledge-vue', 'Vue', 'knowledge'),
			createChild('knowledge-h5', 'H5', 'knowledge'),
			createChild('knowledge-mp', '小程序', 'knowledge'),
			createChild('knowledge-app', 'App', 'knowledge', {
				desc: '原生 App 与 uni-app'
			})
		]
	},
	{
		id: 'difficulty',
		name: '技术难度与最优解',
		desc: '按难度浏览，对比方案与推荐解',
		parentId: '',
		level: 1,
		entry: true,
		queryType: 'category',
		pendingChildren: false,
		children: [
			createChild('difficulty-easy', '简单', 'difficulty', {
				desc: '基础题与入门知识点',
				queryType: 'difficulty',
				difficulty: 'easy'
			}),
			createChild('difficulty-medium', '中等', 'difficulty', {
				desc: '常见进阶题与方案取舍',
				queryType: 'difficulty',
				difficulty: 'medium'
			}),
			createChild('difficulty-hard', '困难', 'difficulty', {
				desc: '综合题与深层原理',
				queryType: 'difficulty',
				difficulty: 'hard'
			}),
			createChild('difficulty-best', '方案对比与最优解', 'difficulty', {
				desc: '同一问题的多种做法、取舍与推荐解',
				queryType: 'bestPractice'
			})
		]
	},
	{
		id: 'browser',
		name: '浏览器特性与知识点',
		desc: '浏览器机制与 Web 基础',
		parentId: '',
		level: 1,
		entry: true,
		queryType: 'category',
		pendingChildren: true,
		children: []
	},
	{
		id: 'perf',
		name: '性能、稳定性与工程化',
		desc: '性能优化、工程化与线上稳定',
		parentId: '',
		level: 1,
		entry: true,
		queryType: 'category',
		pendingChildren: false,
		children: [
			createChild('perf-optimize', '性能优化', 'perf', {
				desc: '加载、渲染、运行时、体积与体验'
			}),
			createChild('perf-engineering', '工程化', 'perf', {
				desc: '构建、规范、CI/CD、监控接入'
			}),
			createChild('perf-stability', '稳定性', 'perf', {
				desc: '异常、降级、容灾、线上质量'
			})
		]
	},
	{
		id: 'frontier',
		name: '前沿知识点',
		desc: '新技术与趋势',
		parentId: '',
		level: 1,
		entry: true,
		queryType: 'category',
		pendingChildren: true,
		children: []
	},
	{
		id: 'architecture',
		name: '架构与设计',
		desc: '分层、模块与可维护性',
		parentId: '',
		level: 1,
		entry: true,
		queryType: 'category',
		pendingChildren: true,
		children: []
	},
	{
		id: 'security',
		name: '安全与隐私',
		desc: '前端安全与隐私合规',
		parentId: '',
		level: 1,
		entry: true,
		queryType: 'category',
		pendingChildren: true,
		children: []
	}
]

export function flattenCategories(tree = categoryTree) {
	const list = []
	tree.forEach((item) => {
		list.push(item)
		if (item.children && item.children.length) {
			list.push(...flattenCategories(item.children))
		}
	})
	return list
}

export function getHomeEntries() {
	return categoryTree.filter((item) => item.entry)
}

export function getCategoryById(id) {
	if (!id) {
		return null
	}
	return flattenCategories().find((item) => item.id === id) || null
}

export function getDifficultyLabel(value) {
	const matched = DIFFICULTY_OPTIONS.find((item) => item.value === value)
	return matched ? matched.label : ''
}
