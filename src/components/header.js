import {categories, infoLinks, store} from '../data.js'
import {getCartState, openCart, subscribeCart} from '../cart.js'
import {escapeHtml, iconHtml} from '../icons.js'
import {getLocation, navigate, subscribeRoute} from '../router.js'
import {renderLogo} from './logo.js'

const container = 'mx-auto w-full max-w-[1240px] px-5 md:px-8'

export function initHeader(headerEl) {
	const { pathname, params } = getLocation()
	const initialQuery = pathname === '/search' ? (params.get('q') ?? '') : ''
	const { count } = getCartState()
	
	headerEl.innerHTML = `
    <div class="bg-brand text-cream/80">
      <div class="${container} flex h-10 items-center justify-between text-[13px]">
        <nav aria-label="Інформація">
          <ul class="flex items-center gap-5 md:gap-7">
            ${infoLinks
		.map(
			(l) => `
                <li>
                  <a href="${l.to}" data-nav="info" class="transition-colors hover:text-white">${escapeHtml(l.label)}</a>
                </li>`,
		)
		.join('')}
          </ul>
        </nav>
        <a href="${store.phoneHref}" class="hidden items-center gap-2 transition-colors hover:text-white sm:flex">
          ${iconHtml('Phone', 'size-3.5', { 'aria-hidden': 'true' })}
          ${escapeHtml(store.phone)}
        </a>
      </div>
    </div>

    <div class="${container} flex items-center gap-4 py-5 md:gap-10">
      ${renderLogo()}
      <form role="search" class="relative flex-1" data-search-form>
        <label for="search" class="sr-only">Пошук книг</label>
        <input
          id="search"
          type="search"
          value="${escapeHtml(initialQuery)}"
          placeholder="Пошук за назвою, автором або жанром"
          class="h-12 w-full rounded-full border border-line bg-cream/60 pl-5 pr-14 text-[15px] outline-none transition placeholder:text-muted focus:border-brand/40 focus:bg-white focus:ring-4 focus:ring-brand/10"
        />
        <button
          type="submit"
          aria-label="Шукати"
          class="absolute right-1.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-brand transition hover:bg-brand-soft"
        >
          ${iconHtml('Search', 'size-[18px]', { 'aria-hidden': 'true' })}
        </button>
      </form>
      <button
        type="button"
        data-cart-trigger
        aria-label="Кошик, товарів: ${count}"
        class="relative flex h-12 shrink-0 items-center gap-2.5 rounded-full bg-brand px-4 text-[15px] font-semibold text-cream transition hover:bg-brand-hover md:px-5"
      >
        ${iconHtml('ShoppingBag', 'size-5', { 'aria-hidden': 'true' })}
        <span class="hidden md:inline">Кошик</span>
        <span
          data-cart-badge
          class="grid h-6 min-w-6 place-items-center rounded-full bg-accent px-1.5 text-xs font-bold text-brand-deep animate-[pop_.3s_ease-out]"
        >
          ${count}
        </span>
      </button>
    </div>

    <nav aria-label="Категорії" class="border-y border-line">
      <ul class="${container} flex flex-wrap items-center gap-x-8 gap-y-1">
        ${categories
		.map(
			(cat) => `
            <li class="group relative">
              <a
                href="${cat.href}"
                data-nav="cat"
                aria-haspopup="true"
                class="flex items-center gap-1.5 py-3.5 text-[15px] font-medium text-ink transition-colors hover:text-brand group-hover:text-brand"
              >
                ${escapeHtml(cat.label)}
                ${iconHtml('ChevronDown', 'size-4 text-muted transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180', { 'aria-hidden': 'true' })}
              </a>
              <div class="invisible absolute left-0 top-full -translate-y-1 pt-1 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <ul class="min-w-64 rounded-xl border border-line bg-white p-2 shadow-[0_18px_40px_-12px_rgba(19,44,38,0.22)]">
                  ${cat.children
				.map(
					(sub) => `
                      <li>
                        <a
                          href="${sub.href}"
                          data-nav="sub"
                          class="block rounded-lg px-3.5 py-2.5 text-[14px] text-ink/80 transition-colors hover:bg-brand-soft hover:text-brand"
                        >
                          ${escapeHtml(sub.label)}
                        </a>
                      </li>`,
				)
				.join('')}
                </ul>
              </div>
            </li>`,
		)
		.join('')}
      </ul>
    </nav>
  `
	
	const searchForm = headerEl.querySelector('[data-search-form]')
	const searchInput = headerEl.querySelector('#search')
	const cartTrigger = headerEl.querySelector('[data-cart-trigger]')
	const cartBadge = headerEl.querySelector('[data-cart-badge]')
	
	searchForm.addEventListener('submit', (e) => {
		e.preventDefault()
		const q = searchInput.value.trim()
		if (q) navigate(`/search?q=${encodeURIComponent(q)}`)
	})
	
	cartTrigger.addEventListener('click', openCart)
	
	subscribeCart(({ count: nextCount }, itemsChanged) => {
		cartTrigger.setAttribute('aria-label', `Кошик, товарів: ${nextCount}`)
		if (itemsChanged) {
			cartBadge.textContent = String(nextCount)
			cartBadge.classList.remove('animate-[pop_.3s_ease-out]')
			void cartBadge.offsetWidth
			cartBadge.classList.add('animate-[pop_.3s_ease-out]')
		}
	})
	
	function syncRoute({ pathname: path, params: queryParams }) {
		searchInput.value = path === '/search' ? (queryParams.get('q') ?? '') : ''
		
		for (const link of headerEl.querySelectorAll('[data-nav="info"]')) {
			const active = path === link.getAttribute('href')
			link.classList.toggle('text-white', active)
			link.classList.toggle('underline', active)
			link.classList.toggle('decoration-accent', active)
			link.classList.toggle('decoration-2', active)
			link.classList.toggle('underline-offset-[6px]', active)
		}
		
		for (const link of headerEl.querySelectorAll('[data-nav="cat"]')) {
			const href = link.getAttribute('href')
			const active = path === href || path.startsWith(`${href}/`)
			link.classList.toggle('text-brand', active)
			link.classList.toggle('text-ink', !active)
		}
		
		for (const link of headerEl.querySelectorAll('[data-nav="sub"]')) {
			const active = path === link.getAttribute('href')
			link.classList.toggle('bg-brand-soft', active)
			link.classList.toggle('font-semibold', active)
			link.classList.toggle('text-brand', active)
			link.classList.toggle('text-ink/80', !active)
		}
	}
	
	syncRoute(getLocation())
	subscribeRoute(syncRoute)
}