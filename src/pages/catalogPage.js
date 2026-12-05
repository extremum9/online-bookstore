import {initBookGrid} from '../components/bookGrid.js'
import {renderBreadcrumbs} from '../components/breadcrumbs.js'
import {books, categories} from '../data.js'
import {navigate} from '../router.js'

export function renderCatalogPage(appEl, categorySlug, subcategorySlug) {
	const category = categorySlug ? categories.find((c) => c.slug === categorySlug) : undefined
	const subcategory = subcategorySlug ? category?.children.find((s) => s.slug === subcategorySlug) : undefined
	
	if ((categorySlug && !category) || (subcategorySlug && !subcategory)) {
		navigate('/', { replace: true })
		return
	}
	
	const title = subcategory?.label ?? category?.label ?? 'Каталог'
	const list = books.filter(
		(b) => (!category || b.category === category.slug) && (!subcategory || b.subcategory === subcategory.slug),
	)
	
	const crumbs = [{ label: 'Каталог', to: '/catalog' }]
	if (category) crumbs.push({ label: category.label, to: category.href })
	if (subcategory) crumbs.push({ label: subcategory.label })
	
	document.title = `${title} — Палітурка`
	
	appEl.innerHTML = `
    <div class="mx-auto w-full max-w-[1240px] px-5 pb-24 pt-8 md:px-8">
      ${renderBreadcrumbs(crumbs)}
      <div data-catalog-grid class="mt-8 scroll-mt-6"></div>
    </div>
  `
	
	initBookGrid(appEl.querySelector('[data-catalog-grid]'), {
		books: list,
		title,
		heading: 'h1',
	})
}