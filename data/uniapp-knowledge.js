/**
 * uni-app 知识点。后续可继续往 knowledge-uniapp 追加条目。
 */
export const uniappKnowledgeArticles = [
	{
		id: 'knowledge-uniapp-overview',
		title: '框架概述与跨端原理',
		categoryId: 'knowledge-uniapp',
		difficulty: 'easy',
		hasBestPractice: false,
		tags: ['uni-app', '跨端', 'Vue'],
		summary: 'uni-app 用 Vue 写一套代码，编译到 App、H5 和各类小程序。核心是编译器加各端运行时。',
		sections: [
			{
				title: '它解决什么问题',
				paragraphs: [
					'uni-app 是 DCloud 推出的跨端框架。开发者按 Vue 语法编写页面，再发布到 iOS、Android、鸿蒙、Web，以及微信、支付宝、抖音等小程序。',
					'它的价值在于复用业务代码、降低多端维护成本。真正落地时，仍要处理平台差异，不能假设所有 API 和样式在每一端都完全一致。'
				]
			},
			{
				title: '编译器与运行时',
				paragraphs: [
					'跨端由两部分配合完成：编译器负责把 Vue 代码转成目标平台代码，运行时负责在真机、浏览器或小程序环境里执行。'
				],
				items: [
					'Web / H5：编译为浏览器可运行的 JS、HTML、CSS。',
					'微信小程序：拆成 wxml、wxss、js 等小程序文件。',
					'App：逻辑层仍以 JS 为主；UTS 代码会编到 Kotlin 或 Swift。',
					'Vue2 项目多基于 webpack，Vue3 项目多基于 Vite。'
				]
			},
			{
				title: '开发规范',
				items: [
					'页面使用 Vue 单文件组件。',
					'视图层组件接近小程序规范，例如 view、text、image。',
					'跨端 API 统一使用 uni 前缀。',
					'数据绑定、事件处理和 Vue 保持一致。',
					'本项目使用 Vue3 与 script setup，页面生命周期从 @dcloudio/uni-app 引入。'
				]
			}
		]
	},
	{
		id: 'knowledge-uniapp-project',
		title: '工程结构与核心配置',
		categoryId: 'knowledge-uniapp',
		difficulty: 'easy',
		hasBestPractice: false,
		tags: ['uni-app', '工程化', 'pages.json'],
		summary: '先认清 pages、App.vue、main.js、manifest.json、pages.json 各自职责，再开始写页面。',
		sections: [
			{
				title: '常用目录',
				items: [
					'pages：页面文件，路径要登记到 pages.json。',
					'components：自定义组件。',
					'static：图片等静态资源。',
					'uni_modules：插件模块。',
					'App.vue：应用入口组件，可写全局样式和应用生命周期。',
					'main.js：创建应用实例。',
					'manifest.json：应用名、版本、各端打包配置。',
					'pages.json：页面路由、导航栏、tabBar。',
					'uni.scss：全局样式变量。'
				]
			},
			{
				title: 'manifest.json',
				paragraphs: [
					'它描述应用身份和各端能力，例如名称、appid、版本号、Vue 版本，以及 App 端需要的原生模块。改应用名、权限或发行配置时，优先看这个文件。'
				]
			},
			{
				title: 'pages.json',
				paragraphs: [
					'它相当于小程序的页面清单。pages 数组第一项是启动页。每个页面可单独配置导航栏标题和样式。需要底部导航时，在这里配置 tabBar。',
					'新增页面后如果只建了 vue 文件、没有写入 pages.json，运行时无法打开该页。'
				]
			}
		]
	},
	{
		id: 'knowledge-uniapp-routing',
		title: '页面结构、路由跳转与传参',
		categoryId: 'knowledge-uniapp',
		difficulty: 'easy',
		hasBestPractice: true,
		tags: ['uni-app', '路由', '传参'],
		summary: '页面在 pages.json 注册。跳转用 uni.navigateTo 等 API，参数放在 URL 上，目标页在 onLoad 读取。',
		sections: [
			{
				title: '页面文件',
				paragraphs: [
					'一个页面通常包含 template、script、style。小程序端建议保留一个根节点，避免多根节点带来的兼容问题。'
				],
				code: '<template>\n	<view class="page">\n		<text>{{ title }}</text>\n	</view>\n</template>\n\n<script setup>\n	import { ref } from \'vue\'\n	import { onLoad } from \'@dcloudio/uni-app\'\n\n	const title = ref(\'详情\')\n\n	onLoad((query) => {\n		title.value = query.id || \'详情\'\n	})\n</script>'
			},
			{
				title: '五种常用跳转',
				items: [
					'uni.navigateTo：保留当前页，打开新页，适合列表进详情。',
					'uni.redirectTo：关闭当前页再打开新页，适合无子类时从分类页转到列表页。',
					'uni.switchTab：进入 tabBar 页面，并关闭其他非 tabBar 页。',
					'uni.reLaunch：关闭所有页面后打开目标页。',
					'uni.navigateBack：返回上一页或多级页面。'
				]
			},
			{
				title: '传参方式',
				paragraphs: [
					'跨页数据优先走 URL 查询参数。目标页在 onLoad 的参数对象里读取。参数需要 encodeURIComponent 时再编码，避免中文或特殊字符被截断。'
				],
				code: 'uni.navigateTo({\n	url: \'/pages/detail/index?id=\' + item.id\n})'
			},
			{
				title: '实践建议',
				paragraphs: [
					'tabBar 页面不要用 navigateTo 打开。需要返回结果时，可用页面栈、全局状态，或在返回前写入本地缓存。H5 端还要注意 hash 变化后，页面是否重新读取了参数。'
				]
			}
		]
	},
	{
		id: 'knowledge-uniapp-components',
		title: '组件系统与 easycom',
		categoryId: 'knowledge-uniapp',
		difficulty: 'easy',
		hasBestPractice: false,
		tags: ['uni-app', '组件', 'easycom'],
		summary: '内置组件覆盖视图、文本、表单和媒体。自定义组件可放在 components 下，符合 easycom 规则时可免手动注册。',
		sections: [
			{
				title: '基础组件',
				items: [
					'视图容器：view 类似 div，scroll-view 用于局部滚动。',
					'基础内容：text 显示文本，rich-text 显示富文本。',
					'表单：input、button、checkbox、switch 等。',
					'媒体：image、video 等。'
				]
			},
			{
				title: '自定义组件',
				paragraphs: [
					'可复用界面放到 components。easycom 开启后，符合约定路径的组件可以在页面里直接使用，不必每次手动 import 和注册。',
					'组件命名可用短横线或大驼峰。跨端项目优先使用 uni-app 内置组件，少直接写 HTML 标签，否则小程序端容易失效。'
				]
			}
		]
	},
	{
		id: 'knowledge-uniapp-api',
		title: 'API 体系与常用能力',
		categoryId: 'knowledge-uniapp',
		difficulty: 'medium',
		hasBestPractice: false,
		tags: ['uni-app', 'API', 'request'],
		summary: '业务代码可用标准 JS。网络、存储、路由等跨端能力走 uni API。小程序和 App 端不能直接依赖 window、document。',
		sections: [
			{
				title: '两层 API',
				paragraphs: [
					'uni-app 的 JS 能力包括标准 ECMAScript，以及框架提供的 uni 扩展 API。前者处理数据和逻辑，后者处理请求、存储、界面反馈和设备能力。'
				]
			},
			{
				title: '和浏览器环境的差别',
				paragraphs: [
					'H5 端可以接触浏览器对象。小程序和 App 端没有完整的 window、document、navigator。写跨端代码时，DOM 操作要换成数据驱动视图，或放到条件编译的 H5 分支里。'
				]
			},
			{
				title: '调用约定',
				items: [
					'uni.on 开头的接口用于监听，参数是回调函数。',
					'多数接口接收对象参数，可提供 success、fail、complete。',
					'异步接口在不传回调时，通常返回 Promise。',
					'同步接口以 Sync 结尾，例如 uni.setStorageSync。'
				]
			},
			{
				title: '高频接口',
				code: 'uni.request({\n	url: \'https://api.example.com/data\',\n	method: \'GET\',\n	success: (res) => {\n		console.log(res.data)\n	}\n})\n\nuni.setStorageSync(\'token\', \'demo\')\nconst token = uni.getStorageSync(\'token\')'
			}
		]
	},
	{
		id: 'knowledge-uniapp-style',
		title: '样式、rpx 与布局适配',
		categoryId: 'knowledge-uniapp',
		difficulty: 'easy',
		hasBestPractice: false,
		tags: ['uni-app', 'rpx', '布局'],
		summary: 'rpx 按屏幕宽度换算，适合做移动端适配。页面布局优先 flex，固定尺寸再用 px。',
		sections: [
			{
				title: 'rpx',
				paragraphs: [
					'rpx 是响应式像素。约定屏幕宽度为 750rpx，因此 1rpx 等于屏幕宽度的 1/750。设计稿按 750 宽出图时，标注多少就可以写多少 rpx。',
					'字体、间距、宽高通常用 rpx。边框、阴影这类需要稳定细线的地方，可以使用 px。'
				]
			},
			{
				title: '样式能力',
				items: [
					'支持常见 CSS，以及 scss、less 等预处理。',
					'页面样式默认作用于当前页，全局样式可写在 App.vue。',
					'App 的 nvue 页面更依赖 flex，部分 CSS 选择器和属性会受限。'
				]
			}
		]
	},
	{
		id: 'knowledge-uniapp-lifecycle',
		title: '应用生命周期与页面生命周期',
		categoryId: 'knowledge-uniapp',
		difficulty: 'medium',
		hasBestPractice: false,
		tags: ['uni-app', '生命周期', 'onLoad'],
		summary: '应用有 onLaunch、onShow、onHide。页面有 onLoad、onShow、onReady、onHide、onUnload。请求参数和刷新时机要分清。',
		sections: [
			{
				title: '应用生命周期',
				items: [
					'onLaunch：应用初始化完成，全局只触发一次，适合做启动配置。',
					'onShow：启动或从后台回到前台。',
					'onHide：从前台进入后台。',
					'onError：应用发生脚本错误。',
					'onPageNotFound：打开了未注册页面。'
				]
			},
			{
				title: '页面生命周期',
				items: [
					'onLoad：页面加载，携带打开参数，适合按 id 拉数据。',
					'onShow：页面显示，从下一页返回时也会触发，适合刷新列表。',
					'onReady：首次渲染完成，适合获取节点信息。',
					'onHide：页面隐藏。',
					'onUnload：页面卸载，适合清理定时器和监听。'
				]
			},
			{
				title: '常见顺序',
				items: [
					'冷启动：onLaunch → 应用 onShow → 首页 onLoad → 首页 onShow → 首页 onReady。',
					'热启动：应用 onShow → 当前页 onShow。',
					'前进跳转：原页 onHide → 新页 onLoad → 新页 onShow → 新页 onReady。'
				]
			},
			{
				title: 'script setup 写法',
				code: 'import { onLoad, onShow } from \'@dcloudio/uni-app\'\n\nonLoad((query) => {\n	loadDetail(query.id)\n})\n\nonShow(() => {\n	refreshIfNeeded()\n})'
			}
		]
	},
	{
		id: 'knowledge-uniapp-store',
		title: '状态管理：Vuex 与 Pinia',
		categoryId: 'knowledge-uniapp',
		difficulty: 'medium',
		hasBestPractice: true,
		tags: ['uni-app', 'Pinia', '状态管理'],
		summary: '跨页共享登录态、筛选条件时再用全局状态。Vue3 项目优先 Pinia，局部状态继续留在页面里。',
		sections: [
			{
				title: '什么时候需要全局状态',
				paragraphs: [
					'页面自己的列表、表单，用 ref 或 reactive 即可。多个页面都要读写的用户信息、主题、购物车，再放到全局仓库。'
				]
			},
			{
				title: 'Vuex 与 Pinia',
				items: [
					'Vuex 是传统方案，有 state、getters、mutations、actions。',
					'Pinia 是 Vue 官方更推荐的方案，API 更短，TypeScript 推断更好，也不再强制 mutations。',
					'uni-app 的 Vue3 项目优先选 Pinia。'
				]
			},
			{
				title: '实践建议',
				paragraphs: [
					'仓库只放真正跨页的数据。页面入参仍走路由。退出登录时同时清仓库和本地缓存，避免脏数据回填。'
				]
			}
		]
	},
	{
		id: 'knowledge-uniapp-ifdef',
		title: '条件编译与平台差异',
		categoryId: 'knowledge-uniapp',
		difficulty: 'medium',
		hasBestPractice: true,
		tags: ['uni-app', '条件编译', 'H5', '小程序'],
		summary: '大部分能力可跨端复用。平台专有代码用 #ifdef / #ifndef 包起来，避免运行时堆很多 if。',
		sections: [
			{
				title: '为什么需要条件编译',
				paragraphs: [
					'框架已经封装了常用组件和 API，但支付、分享、登录、部分样式仍有平台差异。条件编译在打包阶段裁剪代码，目标端不会带上无关实现。'
				]
			},
			{
				title: '常用写法',
				code: '// #ifdef H5\nwindow.addEventListener(\'hashchange\', onHashChange)\n// #endif\n\n// #ifndef H5\n// 非 H5 端执行\n// #endif\n\n// #ifdef H5 || MP-WEIXIN\n// H5 或微信小程序\n// #endif'
			},
			{
				title: '使用范围',
				items: [
					'可写在 JS、模板、样式和部分配置里。',
					'常见平台标识包括 APP-PLUS、H5、MP-WEIXIN、MP-ALIPAY。',
					'平台专有 API 放进对应分支，公共流程留在分支外。'
				]
			}
		]
	},
	{
		id: 'knowledge-uniapp-performance',
		title: '包体积、渲染与首屏优化',
		categoryId: 'knowledge-uniapp',
		difficulty: 'medium',
		hasBestPractice: true,
		tags: ['uni-app', '性能', '分包'],
		summary: '先控制主包体积和首屏请求，再处理长列表与重复渲染。条件编译、分包和按需引入是最常用手段。',
		sections: [
			{
				title: '包体积',
				items: [
					'用条件编译去掉其他端的资源和代码。',
					'大图走压缩或 CDN，避免全部塞进主包。',
					'小程序使用分包，把低频页面移出主包。',
					'调试依赖放到开发依赖，生产包不要带上演示插件。'
				]
			},
			{
				title: '渲染与首屏',
				items: [
					'首屏只请求必要数据，次要模块延后加载。',
					'长列表控制一次渲染数量，必要时分页或虚拟列表。',
					'减少深层监听和无意义的重复计算。',
					'App 端对性能敏感的页面，可评估 nvue 原生渲染。'
				]
			}
		]
	},
	{
		id: 'knowledge-uniapp-nvue',
		title: 'nvue 原生渲染',
		categoryId: 'knowledge-uniapp',
		difficulty: 'hard',
		hasBestPractice: false,
		tags: ['uni-app', 'nvue', 'App'],
		summary: 'nvue 用原生控件渲染 App 页面，适合高性能列表和复杂交互。它和普通 vue 页面可以混用，但样式能力更受限。',
		sections: [
			{
				title: '它是什么',
				paragraphs: [
					'nvue 是 uni-app 在 App 端提供的原生渲染方案。组件会映射到系统原生控件，页面不必完整走 WebView 的 HTML/CSS 渲染路径。',
					'一个应用里可以同时存在 vue 页面和 nvue 页面，并互相跳转。'
				]
			},
			{
				title: '适用场景',
				items: [
					'长列表、频繁滚动的页面。',
					'对启动速度和滑动流畅度要求高的 App 页面。',
					'需要减少 WebView 与原生字体表现差异的界面。'
				]
			},
			{
				title: '注意点',
				items: [
					'布局以 flex 为主。',
					'部分 CSS 选择器、样式属性不可用。',
					'只做 H5 或小程序时，不必引入 nvue。'
				]
			}
		]
	},
	{
		id: 'knowledge-uniapp-uts',
		title: 'UTS 插件',
		categoryId: 'knowledge-uniapp',
		difficulty: 'hard',
		hasBestPractice: false,
		tags: ['uni-app', 'UTS', '原生能力'],
		summary: 'UTS 用来封装系统 API 或第三方 SDK，再以 uni_modules 形式给前端调用，适合补齐框架尚未覆盖的原生能力。',
		sections: [
			{
				title: '定位',
				paragraphs: [
					'当业务需要蓝牙、特定厂商 SDK、系统级能力，而 uni API 没有现成接口时，可以用 UTS 写插件。前端继续按 JS 方式调用，原生细节收口在插件内部。'
				]
			},
			{
				title: '类型与跨端',
				items: [
					'UTS API 插件：扩展原生方法。',
					'UTS 组件：扩展原生界面组件。',
					'同一套插件思路可服务 uni-app 与 uni-app x，鸿蒙端会编到对应原生语言。'
				]
			}
		]
	},
	{
		id: 'knowledge-uniapp-unicloud',
		title: 'uniCloud 云开发',
		categoryId: 'knowledge-uniapp',
		difficulty: 'medium',
		hasBestPractice: false,
		tags: ['uni-app', 'uniCloud', '云函数'],
		summary: 'uniCloud 提供云函数、云数据库和云存储，适合希望少维护服务器的前端项目。正式业务仍要设计权限和数据校验。',
		sections: [
			{
				title: '核心模块',
				items: [
					'云函数：在云端执行业务逻辑。',
					'云数据库：保存结构化数据。',
					'云存储：保存图片和文件。'
				]
			},
			{
				title: '适合什么项目',
				paragraphs: [
					'知识库、活动页、内部工具这类需要快速具备后端能力的项目，可以用 uniCloud 缩短起步时间。涉及支付、隐私数据和复杂权限时，仍要把校验放在云端，前端结果不能直接信任。'
				]
			}
		]
	},
	{
		id: 'knowledge-uniapp-debug',
		title: '调试方法与常用工具',
		categoryId: 'knowledge-uniapp',
		difficulty: 'easy',
		hasBestPractice: false,
		tags: ['uni-app', '调试', 'HBuilderX'],
		summary: 'H5 可在浏览器看控制台。小程序要进对应开发者工具。App 和 Vue 状态可结合 HBuilderX 断点与 uni-app 调试工具。',
		sections: [
			{
				title: '按端选择工具',
				items: [
					'HBuilderX：运行项目、打断点、看变量和调用栈。',
					'浏览器：调试 H5 的网络请求、样式和路由。',
					'微信开发者工具：查看小程序 console、页面结构和请求。',
					'uni-app 的 Vue 调试工具：查看组件树和状态。'
				]
			},
			{
				title: '排查顺序',
				paragraphs: [
					'先确认 pages.json 是否注册页面，再看 onLoad 是否拿到参数，最后核对条件编译是否把当前端代码裁掉。很多“页面空白”其实是路由或参数问题，不是渲染组件坏了。'
				]
			}
		]
	},
	{
		id: 'knowledge-uniapp-plugins',
		title: '插件市场与 UI 生态',
		categoryId: 'knowledge-uniapp',
		difficulty: 'easy',
		hasBestPractice: false,
		tags: ['uni-app', '插件', 'uni-ui'],
		summary: '通用界面优先用官方或成熟组件库。原生插件要核对 appid、包名和目标平台，避免装上却无法打包。',
		sections: [
			{
				title: '插件市场',
				paragraphs: [
					'DCloud 插件市场提供前端组件、JS SDK、页面模板、原生插件和 uniCloud 插件。引入前先看支持平台、维护状态和是否需要原生打包。'
				]
			},
			{
				title: 'UI 选择',
				items: [
					'uni-ui：官方组件库，跨端覆盖较完整。',
					'uView 等第三方库：组件更丰富，但要确认 Vue 版本和目标端。',
					'知识库这类内容型应用，也可以先用自绘的 view/text，减少样式冲突。'
				]
			}
		]
	},
	{
		id: 'knowledge-uniapp-vue-diff',
		title: '与 Vue 项目的关键差异',
		categoryId: 'knowledge-uniapp',
		difficulty: 'medium',
		hasBestPractice: true,
		tags: ['uni-app', 'Vue', '差异'],
		summary: '写法接近 Vue，但路由、组件标签、生命周期和运行环境都不同。按 uni-app 规范写，才能同时跑在小程序和 H5。',
		sections: [
			{
				title: '主要差异',
				items: [
					'路由由 pages.json 和 uni 跳转 API 管理，不使用 Vue Router。',
					'页面额外拥有 onLoad、onShow 等生命周期。',
					'视图层优先使用 view、text、image，而不是 div、span、img。',
					'跨端接口使用 uni.request，而不是默认假设浏览器里的 axios 环境完全可用。',
					'非 H5 端不能依赖 window、document 操作 DOM。'
				]
			},
			{
				title: '迁移建议',
				paragraphs: [
					'先把页面和路由迁到 uni-app 规范，再替换组件标签，最后处理平台 API。状态管理和组合式函数大多可以保留。本项目页面已使用 script setup，生命周期通过 @dcloudio/uni-app 接入。'
				]
			}
		]
	},
	{
		id: 'knowledge-uniapp-path',
		title: '学习路线建议',
		categoryId: 'knowledge-uniapp',
		difficulty: 'easy',
		hasBestPractice: false,
		tags: ['uni-app', '学习路线'],
		summary: '先掌握工程结构、路由、组件和生命周期，再补状态管理与条件编译，最后按项目需要学习 nvue、UTS 和云开发。',
		sections: [
			{
				title: '建议顺序',
				items: [
					'基础：框架定位、目录结构、manifest.json、pages.json。',
					'核心：页面路由、传参、常用组件、uni API、生命周期。',
					'进阶：Pinia、条件编译、H5 与小程序差异。',
					'深入：性能优化、nvue、UTS、uniCloud。',
					'实战：分包发行、真机调试、插件选型。'
				]
			},
			{
				title: '怎么练',
				paragraphs: [
					'用当前知识库项目对照即可：首页进入分类，列表进入详情，详情通过 id 取数。把这条链路在 H5 和微信小程序各走一遍，路由、生命周期和条件编译会更容易记住。'
				]
			}
		]
	}
]
