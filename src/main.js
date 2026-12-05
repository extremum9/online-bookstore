import {closeCart} from './cart.js'
import {initCartDrawer} from './components/cartDrawer.js'
import {initFooter} from './components/footer.js'
import {initHeader} from './components/header.js'
import {renderBookPage} from './pages/bookPage.js'
import {renderCatalogPage} from './pages/catalogPage.js'
import {renderCheckoutPage} from './pages/checkoutPage.js'
import {renderHomePage} from './pages/homePage.js'
import {
	renderAboutPage,
	renderContactsPage,
	renderDeliveryPage,
	renderReturnsPage
} from './pages/infoPages.js'
import {renderSearchPage} from './pages/searchPage.js'
import {getLocation, initRouter, navigate, subscribeRoute} from './router.js'

initHeader(document.getElementById('site-header'))
initFooter(document.getElementById('site-footer'))
initCartDrawer(document.getElementById('cart-drawer'))

const appEl = document.getElementById('app')
let cleanup = null

const routes = {
	'/': renderHomePage,
	'/about': renderAboutPage,
	'/delivery': renderDeliveryPage,
	'/returns': renderReturnsPage,
	'/contacts': renderContactsPage,
	'/checkout': renderCheckoutPage,
}

function renderRoute({ pathname, params }) {
	cleanup?.()
	cleanup = null
	closeCart()
	
	if (pathname === '/search') {
		renderSearchPage(appEl, params)
		return
	}
	
	const render = routes[pathname]
	if (render) {
		cleanup = render(appEl) ?? null
		return
	}
	
	const catalogMatch = pathname.match(/^\/catalog(?:\/([^/]+)(?:\/([^/]+))?)?$/)
	if (catalogMatch) {
		const categorySlug = catalogMatch[1] ? decodeURIComponent(catalogMatch[1]) : undefined
		const subcategorySlug = catalogMatch[2] ? decodeURIComponent(catalogMatch[2]) : undefined
		renderCatalogPage(appEl, categorySlug, subcategorySlug)
		return
	}
	
	const bookMatch = pathname.match(/^\/books\/([^/]+)$/)
	if (bookMatch) {
		renderBookPage(appEl, decodeURIComponent(bookMatch[1]))
		return
	}
	
	navigate('/', { replace: true })
}

initRouter()
renderRoute(getLocation())
subscribeRoute(renderRoute)