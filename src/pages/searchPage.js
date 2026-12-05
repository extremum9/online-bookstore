import {initBookGrid} from '../components/bookGrid.js'
import {renderBreadcrumbs} from '../components/breadcrumbs.js'
import {searchBooks} from '../data.js'

export function renderSearchPage(appEl, params) {
	const query = (params.get('q') ?? '').trim()
	const results = searchBooks(query)
	const title = query ? `Результати пошуку «${query}»` : 'Пошук'
	
	document.title = `${title} — Палітурка`
	
	appEl.innerHTML = `
    <div class="mx-auto w-full max-w-[1240px] px-5 pb-24 pt-8 md:px-8">
      ${renderBreadcrumbs([{ label: 'Результати пошуку' }])}
      <div data-search-grid class="mt-8 scroll-mt-6"></div>
    </div>
  `
	
	const emptyText = query
		? `За вашим запитом нічого не знайдено. Спробуйте змінити запит або перегляньте <a href="/catalog" class="font-semibold text-brand underline underline-offset-4">каталог</a>.`
		: 'Введіть назву книги, автора або жанр у поле пошуку.'
	
	initBookGrid(appEl.querySelector('[data-search-grid]'), {
		books: results,
		title,
		heading: 'h1',
		emptyText,
	})
}