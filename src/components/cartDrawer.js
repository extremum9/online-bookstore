import {formatPrice, FREE_DELIVERY_FROM} from '../data.js'
import {
	changeCartQty,
	closeCart,
	getCartState,
	removeFromCart,
	subscribeCart
} from '../cart.js'
import {escapeHtml, iconHtml} from '../icons.js'
import {renderBookCover} from './bookCover.js'

function renderDrawerContent({ items, count }) {
	const subtotal = items.reduce((sum, i) => sum + i.qty * i.book.price, 0)
	const left = Math.max(0, FREE_DELIVERY_FROM - subtotal)
	const progress = Math.min(100, (subtotal / FREE_DELIVERY_FROM) * 100)
	
	const header = `
    <div class="flex items-center justify-between border-b border-line px-6 py-5">
      <h2 id="cart-title" class="flex items-baseline gap-2.5 font-display text-[26px] font-medium text-brand">
        Кошик
        ${count > 0 ? `<span class="font-sans text-[14px] font-semibold text-muted">${count} шт.</span>` : ''}
      </h2>
      <button
        type="button"
        data-cart-close
        aria-label="Закрити кошик"
        class="grid size-10 place-items-center rounded-full text-ink transition hover:bg-cream"
      >
        ${iconHtml('X', 'size-5')}
      </button>
    </div>
  `
	
	if (items.length === 0) {
		return `
      ${header}
      <div class="flex flex-1 flex-col items-center justify-center px-8 text-center">
        <span class="grid size-20 place-items-center rounded-full bg-cream text-brand">
          ${iconHtml('ShoppingBag', 'size-8', { 'stroke-width': 1.5, 'aria-hidden': 'true' })}
        </span>
        <h3 class="mt-6 font-display text-[22px] font-medium text-ink">Ваш кошик порожній</h3>
        <p class="mt-2 max-w-[260px] text-[14px] leading-relaxed text-muted">
          Додайте книги з каталогу, і вони з'являться тут.
        </p>
        <a
          href="/catalog"
          data-cart-close
          class="group mt-7 inline-flex h-12 items-center gap-2.5 rounded-full bg-brand px-6 text-[14px] font-semibold text-cream transition hover:bg-brand-hover"
        >
          До каталогу
          ${iconHtml('ArrowRight', 'size-4 transition-transform group-hover:translate-x-1', { 'aria-hidden': 'true' })}
        </a>
      </div>
    `
	}
	
	return `
    ${header}
    <div class="border-b border-line bg-cream/60 px-6 py-4">
      <p class="flex items-center gap-2 text-[13px] text-ink">
        ${iconHtml('Truck', 'size-4 text-brand', { 'aria-hidden': 'true' })}
        ${
		left > 0
			? `<span>До безкоштовної доставки залишилось <b class="font-bold text-brand">${formatPrice(left)}</b></span>`
			: `<span class="font-semibold text-brand">Безкоштовна доставка вже ваша!</span>`
	}
      </p>
      <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
        <div class="h-full rounded-full bg-brand transition-[width] duration-500" style="width: ${progress}%"></div>
      </div>
    </div>

    <ul class="flex-1 divide-y divide-line overflow-y-auto px-6">
      ${items
		.map(
			({ book, qty }) => `
          <li class="flex gap-4 py-5" data-book-id="${escapeHtml(book.id)}">
            ${renderBookCover(book, 'w-[72px] shrink-0 text-[5px] shadow-[0_8px_16px_-8px_rgba(19,44,38,0.5)]')}
            <div class="flex min-w-0 flex-1 flex-col">
              <div class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <h3 class="font-display text-[16px] font-semibold leading-snug text-ink">
                    <a href="/books/${escapeHtml(book.id)}" class="transition-colors hover:text-brand">
                      ${escapeHtml(book.title)}
                    </a>
                  </h3>
                  <p class="mt-0.5 truncate text-[13px] text-muted">${escapeHtml(book.author)}</p>
                </div>
                <button
                  type="button"
                  data-cart-action="remove"
                  aria-label="Видалити «${escapeHtml(book.title)}» з кошика"
                  class="-mr-1.5 grid size-8 shrink-0 place-items-center rounded-full text-muted transition hover:bg-cream hover:text-ink"
                >
                  ${iconHtml('Trash2', 'size-4')}
                </button>
              </div>
              <div class="mt-auto flex items-center justify-between pt-3">
                <div class="flex items-center rounded-full border border-line">
                  <button
                    type="button"
                    data-cart-action="dec"
                    data-qty="${qty}"
                    ${qty <= 1 ? 'disabled' : ''}
                    aria-label="Зменшити кількість"
                    class="grid size-8 place-items-center rounded-full text-ink transition hover:bg-cream disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
                  >
                    ${iconHtml('Minus', 'size-3.5')}
                  </button>
                  <span class="w-7 text-center text-[14px] font-semibold tabular-nums" aria-live="polite">
                    ${qty}
                  </span>
                  <button
                    type="button"
                    data-cart-action="inc"
                    data-qty="${qty}"
                    aria-label="Збільшити кількість"
                    class="grid size-8 place-items-center rounded-full text-ink transition hover:bg-cream"
                  >
                    ${iconHtml('Plus', 'size-3.5')}
                  </button>
                </div>
                <div class="text-right">
                  <p class="text-[16px] font-bold text-brand">${formatPrice(book.price * qty)}</p>
                  ${qty > 1 ? `<p class="text-[12px] text-muted">${formatPrice(book.price)} / шт.</p>` : ''}
                </div>
              </div>
            </div>
          </li>`,
		)
		.join('')}
    </ul>

    <div class="border-t border-line px-6 pb-6 pt-5">
      <dl class="space-y-2 text-[14px]">
        <div class="flex justify-between">
          <dt class="text-muted">Товари (${count})</dt>
          <dd class="font-semibold text-ink">${formatPrice(subtotal)}</dd>
        </div>
        <div class="flex justify-between">
          <dt class="text-muted">Доставка</dt>
          <dd class="font-semibold text-ink">${left > 0 ? 'За тарифами перевізника' : 'Безкоштовно'}</dd>
        </div>
        <div class="flex items-baseline justify-between border-t border-line pt-3">
          <dt class="text-[15px] font-bold text-ink">Разом</dt>
          <dd class="font-display text-[26px] font-semibold text-brand">${formatPrice(subtotal)}</dd>
        </div>
      </dl>
      <a
        href="/checkout"
        data-cart-close
        class="group mt-5 flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-brand text-[15px] font-semibold text-cream transition hover:bg-brand-hover"
      >
        Оформити замовлення
        ${iconHtml('ArrowRight', 'size-4 transition-transform group-hover:translate-x-1', { 'aria-hidden': 'true' })}
      </a>
      <button
        type="button"
        data-cart-close
        class="mt-2 h-11 w-full rounded-full text-[14px] font-semibold text-brand transition hover:bg-cream"
      >
        Продовжити покупки
      </button>
    </div>
  `
}

export function initCartDrawer(rootEl) {
	rootEl.innerHTML = `
    <div
      data-cart-backdrop
      class="absolute inset-0 bg-brand-deep/45 backdrop-blur-[2px] opacity-0 transition-opacity duration-300"
    ></div>
    <aside
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-title"
      class="absolute inset-y-0 right-0 flex w-full max-w-[440px] translate-x-full flex-col bg-white shadow-[-24px_0_60px_-20px_rgba(19,44,38,0.35)] transition-transform duration-300 ease-[cubic-bezier(.32,.72,0,1)]"
    ></aside>
  `
	
	const backdrop = rootEl.querySelector('[data-cart-backdrop]')
	const aside = rootEl.querySelector('aside')
	let wasOpen = false
	let prevOverflow = ''
	
	aside.innerHTML = renderDrawerContent(getCartState())
	
	backdrop.addEventListener('click', closeCart)
	
	aside.addEventListener('click', (e) => {
		if (e.target.closest('[data-cart-close]')) {
			closeCart()
			return
		}
		
		const actionBtn = e.target.closest('[data-cart-action]')
		if (!actionBtn) return
		
		const id = actionBtn.closest('[data-book-id]')?.dataset.bookId
		const qty = Number(actionBtn.dataset.qty)
		const action = actionBtn.dataset.cartAction
		
		if (action === 'remove') removeFromCart(id)
		else if (action === 'dec') changeCartQty(id, qty - 1)
		else if (action === 'inc') changeCartQty(id, qty + 1)
	})
	
	const onKeyDown = (e) => {
		if (e.key === 'Escape') closeCart()
	}
	
	subscribeCart((state, itemsChanged) => {
		if (itemsChanged) {
			aside.innerHTML = renderDrawerContent(state)
		}
		
		if (state.isOpen === wasOpen) return
		wasOpen = state.isOpen
		
		rootEl.classList.toggle('pointer-events-none', !state.isOpen)
		rootEl.toggleAttribute('inert', !state.isOpen)
		backdrop.classList.toggle('opacity-100', state.isOpen)
		backdrop.classList.toggle('opacity-0', !state.isOpen)
		aside.classList.toggle('translate-x-0', state.isOpen)
		aside.classList.toggle('translate-x-full', !state.isOpen)
		
		if (state.isOpen) {
			document.addEventListener('keydown', onKeyDown)
			prevOverflow = document.body.style.overflow
			document.body.style.overflow = 'hidden'
			aside.querySelector('[data-cart-close]')?.focus()
		} else {
			document.removeEventListener('keydown', onKeyDown)
			document.body.style.overflow = prevOverflow
		}
	})
}