const listeners = new Set()

export function getLocation() {
	return {
		pathname: window.location.pathname,
		search: window.location.search,
		params: new URLSearchParams(window.location.search),
	}
}

function notify() {
	const loc = getLocation()
	for (const fn of listeners) fn(loc)
}

export function subscribeRoute(fn) {
	listeners.add(fn)
	return () => listeners.delete(fn)
}

export function navigate(to, { replace = false } = {}) {
	const url = new URL(to, window.location.origin)
	const next = `${url.pathname}${url.search}${url.hash}`
	const current = `${window.location.pathname}${window.location.search}${window.location.hash}`
	
	if (next !== current) {
		window.history[replace ? 'replaceState' : 'pushState'](null, '', next)
	}
	notify()
}

export function initRouter() {
	document.addEventListener('click', (e) => {
		if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
		
		const link = e.target.closest('a[href]')
		if (!link || link.target === '_blank' || link.hasAttribute('download')) return
		
		const rawHref = link.getAttribute('href')
		if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('tel:') || rawHref.startsWith('mailto:')) return
		
		const url = new URL(link.href, window.location.origin)
		if (url.origin !== window.location.origin) return
		
		e.preventDefault()
		navigate(`${url.pathname}${url.search}${url.hash}`)
	})
	
	window.addEventListener('popstate', notify)
}