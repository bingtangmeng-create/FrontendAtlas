export function resolvePageId(query) {
	if (query && query.id) {
		return query.id
	}
	const pages = getCurrentPages()
	const current = pages[pages.length - 1] || {}
	if (current.options && current.options.id) {
		return current.options.id
	}
	// #ifdef H5
	const hash = window.location.hash || ''
	const matched = hash.match(/[?&]id=([^&]*)/)
	if (matched) {
		return decodeURIComponent(matched[1])
	}
	// #endif
	return ''
}
