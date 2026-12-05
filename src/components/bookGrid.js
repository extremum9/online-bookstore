import {addToCart} from '../cart.js'
import {formatPrice, plural} from '../data.js'
import {escapeHtml, iconHtml} from '../icons.js'
import {renderBookCover} from './bookCover.js'

const PAGE_SIZE = 8

const sorters = {
	rating: (a, b) => b.rating - a.rating || b.reviews.length - a.reviews.length,
	'price-asc': (a, b) => a.price - b.price,
	'price-desc': (a, b) => b.price - a.price,
}

function renderBookCard(book) {
	return `
    <li>
      <article class="flex h-full flex-col">
        <a href="/books/${escapeHtml(book.id)}" class="block rounded-2xl bg-cream p-6 md:p-8">
          ${renderBookCover(book, 'mx-auto text-[14px] shadow-[0_18px_30px_-14px_rgba(19,44,38,0.45)] md:text-[17px]')}
        </a>
        <div class="flex flex-1 flex-col pt-4">
          <div class="flex items-center gap-1.5 text-[13px]">
            ${iconHtml('Star', 'size-3.5 fill-accent text-accent', { 'aria-hidden': 'true' })}
            <span class="font-bold text-ink">${book.rating.toFixed(1)}</span>
            <span class="text-muted">(${book.reviews.length})</span>
          </div>
          <h3 class="mt-2 font-display text-[18px] font-semibold leading-snug text-ink">
            <a href="/books/${escapeHtml(book.id)}">
              ${escapeHtml(book.title)}
            </a>
          </h3>
          <p class="mt-1 text-[14px] text-muted">${escapeHtml(book.author)}</p>
          <div class="mt-auto flex items-center justify-between gap-3 pt-4">
            <span class="text-[19px] font-bold text-brand">${formatPrice(book.price)}</span>
            <button
              type="button"
              data-add-book="${escapeHtml(book.id)}"
              aria-label="Додати «${escapeHtml(book.title)}» до кошика"
              class="inline-flex h-10 items-center gap-2 rounded-full bg-brand px-4 text-[13px] font-semibold text-cream transition hover:bg-brand-hover"
            >
              ${iconHtml('ShoppingBag', 'size-4', { 'aria-hidden': 'true' })}
              <span class="hidden sm:inline">У кошик</span>
            </button>
          </div>
        </div>
      </article>
    </li>
  `
}

function renderPagination(page, pageCount) {
	if (pageCount <= 1) return ''
	const arrow =
		'grid size-11 place-items-center rounded-full border border-line text-ink transition hover:border-brand/40 hover:text-brand disabled:pointer-events-none disabled:opacity-35'
	
	return `
    <nav aria-label="Сторінки каталогу" class="mt-16 flex items-center justify-center gap-2">
      <button type="button" data-page="${page - 1}" class="${arrow}" ${page === 1 ? 'disabled' : ''} aria-label="Попередня сторінка">
        ${iconHtml('ChevronLeft', 'size-4')}
      </button>
      <ul class="flex items-center gap-1.5">
        ${Array.from({ length: pageCount }, (_, i) => i + 1)
		.map(
			(n) => `
            <li>
              <button
                type="button"
                data-page="${n}"
                ${n === page ? 'aria-current="page"' : ''}
                aria-label="Сторінка ${n}"
                class="grid size-11 place-items-center rounded-full text-[15px] font-semibold tabular-nums transition ${
				n === page ? 'bg-brand text-cream' : 'text-ink hover:bg-cream hover:text-brand'
			}"
              >
                ${n}
              </button>
            </li>`,
		)
		.join('')}
      </ul>
      <button type="button" data-page="${page + 1}" class="${arrow}" ${page === pageCount ? 'disabled' : ''} aria-label="Наступна сторінка">
        ${iconHtml('ChevronRight', 'size-4')}
      </button>
    </nav>
  `
}

export function initBookGrid(containerEl, { books, title, heading = 'h2', emptyText = 'У цьому розділі поки немає книг.' }) {
	let sort = 'rating'
	let page = 1
	const addTimers = new Map()
	const booksById = new Map(books.map((b) => [b.id, b]))
	
	containerEl.innerHTML = `
    <div class="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
      <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <${heading} class="font-display text-[36px] font-medium leading-tight tracking-tight text-brand md:text-[42px]">${escapeHtml(title)}</${heading}>
        <span class="text-[14px] text-muted">${plural(books.length, ['книга', 'книги', 'книг'])}</span>
      </div>
      <span class="relative">
        <select
          aria-label="Сортування"
          data-sort
          class="h-11 cursor-pointer appearance-none rounded-full border border-line bg-white pl-4 pr-10 text-[14px] font-semibold text-ink outline-none transition hover:border-brand/40 focus:border-brand/40 focus:ring-4 focus:ring-brand/10"
        >
          <option value="rating">За рейтингом</option>
          <option value="price-asc">Спершу дешевші</option>
          <option value="price-desc">Спершу дорожчі</option>
        </select>
        ${iconHtml('ChevronDown', 'pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted', { 'aria-hidden': 'true' })}
      </span>
    </div>
    <div data-grid-body></div>
  `
	
	const bodyEl = containerEl.querySelector('[data-grid-body]')
	
	function renderBody() {
		const sorted = [...books].sort(sorters[sort])
		const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
		const visible = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
		
		bodyEl.innerHTML =
			visible.length === 0
				? `<p class="py-16 text-center text-[16px] text-muted">${emptyText}</p>`
				: `<ul class="grid grid-cols-2 gap-x-5 gap-y-12 md:gap-x-8 lg:grid-cols-4">${visible.map(renderBookCard).join('')}</ul>${renderPagination(page, pageCount)}`
	}
	
	renderBody()
	
	containerEl.querySelector('[data-sort]').addEventListener('change', (e) => {
		sort = e.target.value
		page = 1
		renderBody()
	})
	
	containerEl.addEventListener('click', (e) => {
		const addBtn = e.target.closest('[data-add-book]')
		if (addBtn) {
			const id = addBtn.dataset.addBook
			const book = booksById.get(id)
			if (!book) return
			
			addToCart(book)
			addBtn.classList.remove('bg-brand', 'text-cream', 'hover:bg-brand-hover')
			addBtn.classList.add('bg-accent', 'text-brand-deep')
			addBtn.innerHTML = `${iconHtml('Check', 'size-4', { 'aria-hidden': 'true' })}<span class="hidden sm:inline">Додано</span>`
			
			clearTimeout(addTimers.get(id))
			addTimers.set(
				id,
				window.setTimeout(() => {
					addBtn.classList.remove('bg-accent', 'text-brand-deep')
					addBtn.classList.add('bg-brand', 'text-cream', 'hover:bg-brand-hover')
					addBtn.innerHTML = `${iconHtml('ShoppingBag', 'size-4', { 'aria-hidden': 'true' })}<span class="hidden sm:inline">У кошик</span>`
					addTimers.delete(id)
				}, 1400),
			)
			return
		}
		
		const pageBtn = e.target.closest('[data-page]')
		if (pageBtn && !pageBtn.disabled) {
			page = Number(pageBtn.dataset.page)
			renderBody()
			containerEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
		}
	})
}