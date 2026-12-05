import {addToCart} from '../cart.js'
import {renderBreadcrumbs} from '../components/breadcrumbs.js'
import {renderBookCover} from '../components/bookCover.js'
import {renderStars} from '../components/stars.js'
import {formatPrice, getBook, getBookCategory, pluralReviews} from '../data.js'
import {escapeHtml, iconHtml} from '../icons.js'
import {navigate} from '../router.js'

const dateFormat = new Intl.DateTimeFormat('uk-UA', { day: 'numeric', month: 'long', year: 'numeric' })

function renderReviews(book) {
	const total = book.reviews.length
	const distribution = [5, 4, 3, 2, 1].map((stars) => ({
		stars,
		count: book.reviews.filter((r) => r.rating === stars).length,
	}))
	
	return `
    <section id="reviews" aria-labelledby="reviews-title" class="mt-20 scroll-mt-8 border-t border-line pt-12">
      <h2 id="reviews-title" class="font-display text-[30px] font-medium tracking-tight text-ink md:text-[36px]">
        Відгуки
      </h2>

      <div class="mt-8 grid items-start gap-10 md:grid-cols-[280px_1fr] lg:gap-16">
        <div class="rounded-2xl bg-cream p-7">
          <p class="font-display text-[56px] font-semibold leading-none text-brand">${book.rating.toFixed(1)}</p>
          <div class="mt-3">
            ${renderStars(book.rating, 'size-5')}
          </div>
          <p class="mt-2 text-[14px] text-muted">на основі ${pluralReviews(total)}</p>
          <ul class="mt-6 space-y-2">
            ${distribution
		.map(
			({ stars, count }) => `
                <li class="flex items-center gap-3 text-[13px] text-muted">
                  <span class="w-3 text-right font-semibold text-ink">${stars}</span>
                  <span class="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                    <span class="block h-full rounded-full bg-accent" style="width: ${total > 0 ? (count / total) * 100 : 0}%"></span>
                  </span>
                  <span class="w-4 tabular-nums">${count}</span>
                </li>`,
		)
		.join('')}
          </ul>
        </div>

        <ul class="divide-y divide-line">
          ${book.reviews
		.map((r) => {
			const initials = r.name
				.split(' ')
				.map((p) => p[0])
				.join('')
			
			return `
                <li class="py-7 first:pt-0">
                  <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span class="grid size-10 place-items-center rounded-full bg-brand-soft text-[14px] font-bold text-brand" aria-hidden="true">
                      ${escapeHtml(initials)}
                    </span>
                    <div class="min-w-0 flex-1">
                      <p class="font-semibold text-ink">${escapeHtml(r.name)}</p>
                      <time datetime="${escapeHtml(r.date)}" class="text-[13px] text-muted">
                        ${escapeHtml(dateFormat.format(new Date(r.date)))}
                      </time>
                    </div>
                    ${renderStars(r.rating)}
                  </div>
                  <p class="mt-4 text-[15px] leading-relaxed text-ink/80">${escapeHtml(r.text)}</p>
                </li>`
		})
		.join('')}
        </ul>
      </div>
    </section>
  `
}

export function renderBookPage(appEl, id) {
	const book = getBook(id)
	if (!book) {
		navigate('/', { replace: true })
		return
	}
	
	const { category, subcategory } = getBookCategory(book)
	const inStock = book.availability === 'in'
	
	const specs = [
		['Автор', book.author],
		['Категорія', [category?.label, subcategory?.label].filter(Boolean).join(' / ')],
		['Видавництво', book.publisher],
		['Рік видання', String(book.year)],
		['Мова', book.language],
		['Кількість сторінок', String(book.pages)],
		['Тип обкладинки', book.coverType],
		['Формат', book.format],
		['ISBN', book.isbn],
	]
	
	document.title = `${book.title} — ${book.author} | Палітурка`
	
	appEl.innerHTML = `
    <div class="mx-auto w-full max-w-[1240px] px-5 pb-24 pt-8 md:px-8">
      ${renderBreadcrumbs([
		...(category ? [{ label: category.label, to: category.href }] : []),
		...(subcategory ? [{ label: subcategory.label, to: subcategory.href }] : []),
		{ label: book.title },
	])}

      <div class="mt-8 grid items-start gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div class="rounded-[24px] bg-cream px-[14%] py-[12%] md:sticky md:top-8">
          ${renderBookCover(book, 'text-[18px] shadow-[0_30px_50px_-20px_rgba(19,44,38,0.5)] sm:text-[24px] md:text-[18px] lg:text-[24px]')}
        </div>

        <div>
          <p class="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[13px] font-semibold ${
		inStock ? 'bg-brand-soft text-brand' : 'bg-accent/15 text-[#8a5f12]'
	}">
            <span class="size-2 rounded-full ${inStock ? 'bg-brand' : 'bg-accent'}"></span>
            ${inStock ? 'В наявності' : 'Закінчується'}
          </p>

          <h1 class="mt-5 font-display text-[36px] font-medium leading-[1.1] tracking-tight text-ink md:text-[46px]">
            ${escapeHtml(book.title)}
          </h1>
          <p class="mt-3 text-[17px] text-muted">${escapeHtml(book.author)}</p>

          <a href="#reviews" class="mt-4 inline-flex items-center gap-2.5 text-[14px] text-muted transition-colors hover:text-brand">
            ${renderStars(book.rating)}
            <span class="font-bold text-ink">${book.rating.toFixed(1)}</span>
            <span>· ${pluralReviews(book.reviews.length)}</span>
          </a>

          <p class="mt-7 text-[16px] leading-[1.75] text-ink/80">${escapeHtml(book.description)}</p>

          <div class="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-line py-6">
            <span class="font-display text-[36px] font-semibold leading-none text-brand">${formatPrice(book.price)}</span>
            <button
              type="button"
              data-add-to-cart
              class="inline-flex h-13 min-w-[220px] items-center justify-center gap-2.5 rounded-full bg-brand px-7 text-[15px] font-semibold text-cream transition hover:bg-brand-hover"
            >
              ${iconHtml('ShoppingBag', 'size-5', { 'aria-hidden': 'true' })}
              Додати до кошика
            </button>
          </div>
          <p class="mt-4 flex items-center gap-2 text-[13px] text-muted">
            ${iconHtml('Truck', 'size-4 text-brand', { 'aria-hidden': 'true' })}
            Безкоштовна доставка при замовленні від 1000 грн
          </p>

          <h2 class="mt-12 font-display text-[24px] font-medium text-ink">Характеристики</h2>
          <dl class="mt-4 divide-y divide-line border-y border-line text-[15px]">
            ${specs
		.map(
			([label, value]) => `
                <div class="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-3">
                  <dt class="text-muted">${escapeHtml(label)}</dt>
                  <dd class="font-medium text-ink">${escapeHtml(value)}</dd>
                </div>`,
		)
		.join('')}
          </dl>
        </div>
      </div>

      ${renderReviews(book)}
    </div>
  `
	
	const addBtn = appEl.querySelector('[data-add-to-cart]')
	let addTimer = null
	
	addBtn.addEventListener('click', () => {
		addToCart(book)
		addBtn.classList.remove('bg-brand', 'text-cream', 'hover:bg-brand-hover')
		addBtn.classList.add('bg-accent', 'text-brand-deep')
		addBtn.innerHTML = `${iconHtml('Check', 'size-5', { 'aria-hidden': 'true' })} Додано до кошика`
		
		clearTimeout(addTimer)
		addTimer = window.setTimeout(() => {
			addBtn.classList.remove('bg-accent', 'text-brand-deep')
			addBtn.classList.add('bg-brand', 'text-cream', 'hover:bg-brand-hover')
			addBtn.innerHTML = `${iconHtml('ShoppingBag', 'size-5', { 'aria-hidden': 'true' })} Додати до кошика`
			addTimer = null
		}, 1600)
	})
}