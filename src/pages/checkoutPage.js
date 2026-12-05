import {clearCart, getCartState, subscribeCart} from '../cart.js'
import {renderBookCover} from '../components/bookCover.js'
import {renderBreadcrumbs} from '../components/breadcrumbs.js'
import {formatPrice, FREE_DELIVERY_FROM} from '../data.js'
import {escapeHtml, iconHtml} from '../icons.js'

const deliveryOptions = [
	{ id: 'np-branch', carrier: 'Нова Пошта', label: 'У відділення', term: '1–3 дні', kind: 'branch' },
	{ id: 'np-locker', carrier: 'Нова Пошта', label: 'У поштомат', term: '1–3 дні', kind: 'locker' },
	{ id: 'np-courier', carrier: 'Нова Пошта', label: 'Кур’єром за адресою', term: '1–3 дні', kind: 'courier' },
	{ id: 'up-branch', carrier: 'Укрпошта', label: 'У відділення', term: '3–5 днів', kind: 'branch' },
	{
		id: 'up-courier',
		carrier: 'Укрпошта',
		label: 'Кур’єром за адресою',
		term: '3–6 днів',
		kind: 'courier',
		note: 'Якщо доступно у вашому населеному пункті',
	},
]

const carriers = ['Нова Пошта', 'Укрпошта']

const paymentOptions = [
	{
		id: 'cod',
		label: 'При отриманні на відділенні обраної служби доставки',
		text: 'Готівкою або карткою після огляду книг. Перевізник стягує комісію за грошовий переказ.',
	},
	{
		id: 'card',
		label: 'Оплата карткою онлайн',
		text: 'Безпечна оплата одразу після підтвердження замовлення.',
		chips: ['LiqPay', 'MonoPay', 'Apple Pay', 'Google Pay', 'Visa / Mastercard'],
	},
	{
		id: 'fop',
		label: 'Оплата на картку ФОП',
		text: 'Менеджер надішле реквізити після підтвердження замовлення.',
	},
	{
		id: 'iban',
		label: 'Оплата на розрахунковий рахунок (IBAN)',
		text: 'Надішлемо рахунок з реквізитами на ваш email.',
	},
]

const nextSteps = {
	cod: 'Оплатіть замовлення при отриманні у відділенні. Перевізник стягує комісію за грошовий переказ згідно зі своїми тарифами.',
	card: 'Посилання на оплату через LiqPay, MonoPay, Apple Pay, Google Pay або картою Visa / Mastercard надійде на ваш email. Відправимо замовлення одразу після оплати.',
	fop: 'Менеджер зв’яжеться з вами та надішле реквізити картки ФОП. Відправимо замовлення після надходження оплати.',
	iban: 'Рахунок з реквізитами IBAN надійде на ваш email. Відправимо замовлення після зарахування коштів.',
}

const inputClass =
	'h-12 w-full rounded-xl border border-line bg-white px-4 text-[15px] text-ink outline-none transition placeholder:text-muted/80 focus:border-brand/50 focus:ring-4 focus:ring-brand/10'

const emptyForm = () => ({
	firstName: '',
	lastName: '',
	phone: '+380 ',
	email: '',
	city: '',
	branch: '',
	street: '',
	house: '',
	apartment: '',
	comment: '',
})

function validate(form, kind) {
	const errors = {}
	const required = (name, message) => {
		if (!form[name].trim()) errors[name] = message
	}
	
	required('firstName', 'Вкажіть ім’я')
	required('lastName', 'Вкажіть прізвище')
	if (!/^\+?380\d{9}$/.test(form.phone.replace(/[\s()-]/g, ''))) {
		errors.phone = 'Вкажіть номер у форматі +380 XX XXX XX XX'
	}
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
		errors.email = 'Вкажіть коректний email'
	}
	required('city', 'Вкажіть населений пункт')
	
	if (kind === 'courier') {
		required('street', 'Вкажіть вулицю')
		required('house', 'Вкажіть номер будинку')
	} else {
		required('branch', kind === 'locker' ? 'Вкажіть номер поштомату' : 'Вкажіть номер відділення')
	}
	
	return errors
}

function renderStep(index, title, content) {
	return `
    <section>
      <h2 class="mb-6 flex items-center gap-3.5 font-display text-[22px] font-medium text-ink">
        <span class="grid size-8 place-items-center rounded-full bg-brand text-[14px] font-semibold text-cream">${index}</span>
        ${escapeHtml(title)}
      </h2>
      ${content}
    </section>
  `
}

function renderField({ id, label, value, error, type = 'text', autoComplete, inputMode }) {
	return `
    <div>
      <label for="${id}" class="mb-1.5 block text-[14px] font-semibold text-ink">
        ${escapeHtml(label)}
      </label>
      <input
        id="${id}"
        name="${id}"
        type="${type}"
        value="${escapeHtml(value)}"
        ${autoComplete ? `autocomplete="${autoComplete}"` : ''}
        ${inputMode ? `inputmode="${inputMode}"` : ''}
        aria-invalid="${error ? 'true' : 'false'}"
        ${error ? `aria-describedby="${id}-error"` : ''}
        class="${inputClass}${error ? ' border-[#b4432f]/60 focus:border-[#b4432f]/70 focus:ring-[#b4432f]/10' : ''}"
      />
      <p id="${id}-error" class="mt-1.5 text-[13px] text-[#b4432f]${error ? '' : ' hidden'}">${error ? escapeHtml(error) : ''}</p>
    </div>
  `
}

function optionCardClass(checked, disabled) {
	const base =
		'flex items-start gap-3.5 rounded-xl border p-4 text-[14px] transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand/15'
	if (disabled) return `${base} cursor-not-allowed border-line opacity-55`
	if (checked) return `${base} cursor-pointer border-brand bg-brand-soft/50 ring-1 ring-brand`
	return `${base} cursor-pointer border-line hover:border-brand/40`
}

function renderOptionCard({ name, value, checked, disabled = false, content }) {
	return `
    <label data-option-card="${name}" data-option-value="${value}" class="${optionCardClass(checked, disabled)}">
      <input type="radio" name="${name}" value="${value}" ${checked ? 'checked' : ''} ${disabled ? 'disabled' : ''} class="sr-only" />
      <span
        data-radio-dot
        aria-hidden="true"
        class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 ${checked ? 'border-brand bg-brand' : 'border-line bg-white'}"
      >
        ${checked ? '<span class="size-2 rounded-full bg-cream"></span>' : ''}
      </span>
      ${content}
    </label>
  `
}

function renderAddressFields(form, kind, errors) {
	const cityField = renderField({
		id: 'city',
		label: 'Населений пункт',
		value: form.city,
		error: errors.city,
		autoComplete: 'address-level2',
	})
	
	if (kind === 'courier') {
		return `
      ${cityField}
      ${renderField({ id: 'street', label: 'Вулиця', value: form.street, error: errors.street, autoComplete: 'address-line1' })}
      ${renderField({ id: 'house', label: 'Будинок', value: form.house, error: errors.house })}
      ${renderField({ id: 'apartment', label: 'Квартира', value: form.apartment })}
    `
	}
	
	return `
    ${cityField}
    ${renderField({
		id: 'branch',
		label: kind === 'locker' ? 'Номер поштомату' : 'Номер відділення',
		value: form.branch,
		error: errors.branch,
		inputMode: 'numeric',
	})}
  `
}

function renderSummary(items, freeDelivery) {
	const subtotal = items.reduce((s, i) => s + i.qty * i.book.price, 0)
	const count = items.reduce((s, i) => s + i.qty, 0)
	
	return `
    <h2 class="font-display text-[22px] font-medium text-ink">Ваше замовлення</h2>
    <ul class="mt-5 max-h-[320px] divide-y divide-line overflow-y-auto">
      ${items
		.map(
			({ book, qty }) => `
          <li class="flex gap-3.5 py-3.5 first:pt-0">
            ${renderBookCover(book, 'w-12 shrink-0 text-[3.5px]')}
            <div class="min-w-0 flex-1">
              <p class="truncate text-[14px] font-semibold text-ink">${escapeHtml(book.title)}</p>
              <p class="truncate text-[13px] text-muted">${escapeHtml(book.author)}</p>
              <p class="mt-1 text-[13px] text-muted">${qty} × ${formatPrice(book.price)}</p>
            </div>
            <p class="shrink-0 text-[14px] font-bold text-ink">${formatPrice(book.price * qty)}</p>
          </li>`,
		)
		.join('')}
    </ul>
    <dl class="mt-5 space-y-2 border-t border-line pt-5 text-[14px]">
      <div class="flex justify-between gap-4">
        <dt class="text-muted">Товари (${count})</dt>
        <dd class="font-semibold text-ink">${formatPrice(subtotal)}</dd>
      </div>
      <div class="flex justify-between gap-4">
        <dt class="text-muted">Доставка</dt>
        <dd class="text-right font-semibold text-ink">${freeDelivery ? 'Безкоштовно' : 'За тарифами перевізника'}</dd>
      </div>
      <div class="flex items-baseline justify-between gap-4 border-t border-line pt-3">
        <dt class="text-[15px] font-bold text-ink">До сплати</dt>
        <dd class="font-display text-[28px] font-semibold text-brand">${formatPrice(subtotal)}</dd>
      </div>
    </dl>
    <button
      type="submit"
      class="group mt-6 flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-brand text-[15px] font-semibold text-cream transition hover:bg-brand-hover"
    >
      Підтвердити замовлення
      ${iconHtml('ArrowRight', 'size-4 transition-transform group-hover:translate-x-1', { 'aria-hidden': 'true' })}
    </button>
    <p data-form-alert role="alert" class="mt-3 hidden text-center text-[13px] font-semibold text-[#b4432f]">
      Будь ласка, заповніть обов’язкові поля
    </p>
    <p class="mt-4 text-center text-[12px] leading-relaxed text-muted">
      Підтверджуючи замовлення, ви погоджуєтеся з умовами публічної оферти та політики конфіденційності.
    </p>
  `
}

function renderEmptyCart() {
	return `
    <div class="mx-auto max-w-md py-20 text-center">
      <span class="mx-auto grid size-20 place-items-center rounded-full bg-cream text-brand">
        ${iconHtml('ShoppingBag', 'size-8', { 'stroke-width': 1.5, 'aria-hidden': 'true' })}
      </span>
      <h1 class="mt-6 font-display text-[30px] font-medium text-ink">Ваш кошик порожній</h1>
      <p class="mt-2 text-[15px] text-muted">Додайте книги з каталогу, щоб оформити замовлення.</p>
      <a
        href="/catalog"
        class="mt-7 inline-flex h-12 items-center gap-2.5 rounded-full bg-brand px-6 text-[15px] font-semibold text-cream transition hover:bg-brand-hover"
      >
        До каталогу
        ${iconHtml('ArrowRight', 'size-4', { 'aria-hidden': 'true' })}
      </a>
    </div>
  `
}

function renderOrderConfirmation(order) {
	const { form, delivery, payment } = order
	const address =
		delivery.kind === 'courier'
			? [form.city, form.street, form.house && `буд. ${form.house}`, form.apartment && `кв. ${form.apartment}`]
				.filter(Boolean)
				.join(', ')
			: `${form.city}, ${delivery.kind === 'locker' ? 'поштомат' : 'відділення'} № ${form.branch}`
	
	const rows = [
		['Отримувач', `${form.firstName} ${form.lastName}, ${form.phone}`],
		['Доставка', `${delivery.carrier}, ${delivery.label.toLowerCase()}`],
		['Адреса', address],
		['Оплата', payment.label],
		['Сума', `${formatPrice(order.total)}${order.freeDelivery ? ' · доставка безкоштовна' : ' + доставка за тарифами перевізника'}`],
	]
	
	return `
    <div class="mx-auto max-w-[640px] py-12 md:py-16">
      <span class="grid size-16 place-items-center rounded-full bg-brand text-cream">
        ${iconHtml('Check', 'size-8', { 'stroke-width': 2.2, 'aria-hidden': 'true' })}
      </span>
      <h1 class="mt-7 font-display text-[36px] font-medium leading-tight tracking-tight text-brand md:text-[42px]">
        Дякуємо за замовлення!
      </h1>
      <p class="mt-3 text-[17px] leading-relaxed text-ink/80">
        Замовлення <strong class="font-semibold text-ink">№ ${escapeHtml(order.number)}</strong> прийнято. Підтвердження надіслано на
        <strong class="font-semibold text-ink">${escapeHtml(form.email)}</strong>.
      </p>
      <p class="mt-4 rounded-xl bg-cream p-5 text-[15px] leading-relaxed text-ink/80">${nextSteps[payment.id]}</p>

      <dl class="mt-8 divide-y divide-line border-y border-line text-[15px]">
        ${rows
		.map(
			([label, value]) => `
            <div class="grid gap-1 py-3.5 sm:grid-cols-[140px_1fr] sm:gap-4">
              <dt class="text-muted">${escapeHtml(label)}</dt>
              <dd class="font-medium text-ink">${escapeHtml(value)}</dd>
            </div>`,
		)
		.join('')}
      </dl>

      <a
        href="/catalog"
        class="mt-10 inline-flex h-12 items-center gap-2.5 rounded-full bg-brand px-6 text-[15px] font-semibold text-cream transition hover:bg-brand-hover"
      >
        Продовжити покупки
        ${iconHtml('ArrowRight', 'size-4', { 'aria-hidden': 'true' })}
      </a>
    </div>
  `
}

export function renderCheckoutPage(appEl) {
	let order = null
	const form = emptyForm()
	let deliveryId = 'np-branch'
	let paymentId = 'card'
	let submitted = false
	
	const getDelivery = () => deliveryOptions.find((d) => d.id === deliveryId)
	const isFreeDelivery = (items, delivery) =>
		items.reduce((s, i) => s + i.qty * i.book.price, 0) >= FREE_DELIVERY_FROM && delivery.kind !== 'courier'
	
	function renderPage() {
		const { items } = getCartState()
		document.title = order ? 'Замовлення прийнято — Палітурка' : 'Оформлення замовлення — Палітурка'
		
		const breadcrumbs = renderBreadcrumbs([{ label: 'Оформлення замовлення' }])
		
		if (order) {
			appEl.innerHTML = `
        <div class="mx-auto w-full max-w-[1240px] px-5 pb-24 pt-8 md:px-8">
          ${breadcrumbs}
          ${renderOrderConfirmation(order)}
        </div>
      `
			return
		}
		
		if (items.length === 0) {
			appEl.innerHTML = `
        <div class="mx-auto w-full max-w-[1240px] px-5 pb-24 pt-8 md:px-8">
          ${breadcrumbs}
          ${renderEmptyCart()}
        </div>
      `
			return
		}
		
		const delivery = getDelivery()
		const subtotal = items.reduce((s, i) => s + i.qty * i.book.price, 0)
		const errors = submitted ? validate(form, delivery.kind) : {}
		
		const contactsStep = renderStep(
			1,
			'Контактні дані',
			`
        <div class="grid gap-5 sm:grid-cols-2">
          ${renderField({ id: 'firstName', label: 'Ім’я', value: form.firstName, error: errors.firstName, autoComplete: 'given-name' })}
          ${renderField({ id: 'lastName', label: 'Прізвище', value: form.lastName, error: errors.lastName, autoComplete: 'family-name' })}
          ${renderField({ id: 'phone', label: 'Телефон', type: 'tel', value: form.phone, error: errors.phone, autoComplete: 'tel' })}
          ${renderField({ id: 'email', label: 'Email', type: 'email', value: form.email, error: errors.email, autoComplete: 'email' })}
        </div>
      `,
		)
		
		const deliveryStep = renderStep(
			2,
			'Доставка',
			`
        <fieldset>
          <legend class="sr-only">Спосіб доставки</legend>
          <div class="grid gap-6 md:grid-cols-2">
            ${carriers
				.map(
					(carrier) => `
                <div>
                  <p class="mb-3 text-[13px] font-bold uppercase tracking-[0.14em] text-muted">${carrier}</p>
                  <div class="space-y-2.5">
                    ${deliveryOptions
						.filter((o) => o.carrier === carrier)
						.map((o) => {
							const free = subtotal >= FREE_DELIVERY_FROM && o.kind !== 'courier'
							return renderOptionCard({
								name: 'delivery',
								value: o.id,
								checked: deliveryId === o.id,
								content: `
                            <span class="flex flex-1 items-start justify-between gap-3">
                              <span>
                                <span class="block font-semibold text-ink">${o.label}</span>
                                <span class="mt-0.5 block text-[13px] text-muted">${o.term}${o.note ? ` · ${o.note}` : ''}</span>
                              </span>
                              <span data-delivery-price="${o.id}" class="shrink-0 text-right text-[13px] font-semibold ${free ? 'text-brand' : 'text-muted'}">
                                ${free ? 'Безкоштовно' : 'За тарифами'}
                              </span>
                            </span>
                          `,
							})
						})
						.join('')}
                  </div>
                </div>`,
				)
				.join('')}
          </div>
        </fieldset>
        <div data-address-fields class="mt-7 grid gap-5 sm:grid-cols-2">
          ${renderAddressFields(form, delivery.kind, errors)}
        </div>
        <p class="mt-4 text-[13px] text-muted">
          Замовлення, оформлені в робочий день до 14:00, відправляємо того ж дня. Безкоштовна доставка у відділення або поштомат — від ${formatPrice(FREE_DELIVERY_FROM)}.
        </p>
      `,
		)
		
		const paymentStep = renderStep(
			3,
			'Оплата',
			`
        <fieldset class="space-y-2.5">
          <legend class="sr-only">Спосіб оплати</legend>
          ${paymentOptions
				.map(({ id, label, text, chips }) => {
					const disabled = id === 'cod' && delivery.kind !== 'branch'
					return renderOptionCard({
						name: 'payment',
						value: id,
						checked: paymentId === id,
						disabled,
						content: `
                  <span class="flex-1">
                    <span class="block font-semibold text-ink">${label}</span>
                    <span data-payment-text="${id}" class="mt-0.5 block text-[13px] leading-relaxed text-muted">
                      ${disabled ? 'Доступно лише при доставці у відділення.' : text}
                    </span>
                    ${
							chips
								? `<span class="mt-2.5 flex flex-wrap gap-1.5">${chips
									.map((c) => `<span class="rounded-full border border-line bg-white px-2.5 py-0.5 text-[12px] font-semibold text-ink">${c}</span>`)
									.join('')}</span>`
								: ''
						}
                  </span>
                `,
					})
				})
				.join('')}
        </fieldset>
      `,
		)
		
		const commentStep = renderStep(
			4,
			'Коментар до замовлення',
			`
        <label for="comment" class="sr-only">Коментар до замовлення</label>
        <textarea
          id="comment"
          name="comment"
          rows="4"
          placeholder="Наприклад, побажання щодо пакування чи доставки"
          class="${inputClass} h-auto resize-y py-3"
        >${escapeHtml(form.comment)}</textarea>
      `,
		)
		
		appEl.innerHTML = `
      <div class="mx-auto w-full max-w-[1240px] px-5 pb-24 pt-8 md:px-8">
        ${breadcrumbs}
        <h1 class="mt-8 font-display text-[36px] font-medium leading-tight tracking-tight text-brand md:text-[42px]">
          Оформлення замовлення
        </h1>
        <form data-checkout-form novalidate class="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
          <div class="space-y-12">
            ${contactsStep}
            ${deliveryStep}
            ${paymentStep}
            ${commentStep}
          </div>
          <aside data-checkout-summary class="rounded-[24px] border border-line bg-white p-6 md:p-7 lg:sticky lg:top-8">
            ${renderSummary(items, isFreeDelivery(items, delivery))}
          </aside>
        </form>
      </div>
    `
		
		bindFormEvents()
	}
	
	function syncValidation() {
		const errors = submitted ? validate(form, getDelivery().kind) : {}
		for (const input of appEl.querySelectorAll('[data-checkout-form] input[id]')) {
			const err = errors[input.id]
			const errEl = document.getElementById(`${input.id}-error`)
			input.setAttribute('aria-invalid', err ? 'true' : 'false')
			if (err) {
				input.setAttribute('aria-describedby', `${input.id}-error`)
				input.classList.add('border-[#b4432f]/60', 'focus:border-[#b4432f]/70', 'focus:ring-[#b4432f]/10')
			} else {
				input.removeAttribute('aria-describedby')
				input.classList.remove('border-[#b4432f]/60', 'focus:border-[#b4432f]/70', 'focus:ring-[#b4432f]/10')
			}
			if (errEl) {
				errEl.textContent = err ?? ''
				errEl.classList.toggle('hidden', !err)
			}
		}
		const alertEl = appEl.querySelector('[data-form-alert]')
		if (alertEl) {
			alertEl.classList.toggle('hidden', !submitted || Object.keys(errors).length === 0)
		}
		return errors
	}
	
	function syncOptionCards() {
		const delivery = getDelivery()
		for (const card of appEl.querySelectorAll('[data-option-card]')) {
			const name = card.dataset.optionCard
			const val = card.dataset.optionValue
			const checked = name === 'delivery' ? deliveryId === val : paymentId === val
			const disabled = name === 'payment' && val === 'cod' && delivery.kind !== 'branch'
			
			card.className = optionCardClass(checked, disabled)
			const radio = card.querySelector('input[type="radio"]')
			radio.checked = checked
			radio.disabled = disabled
			
			const dot = card.querySelector('[data-radio-dot]')
			dot.className = `mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 ${checked ? 'border-brand bg-brand' : 'border-line bg-white'}`
			dot.innerHTML = checked ? '<span class="size-2 rounded-full bg-cream"></span>' : ''
		}
		
		const codTextEl = appEl.querySelector('[data-payment-text="cod"]')
		if (codTextEl) {
			codTextEl.textContent =
				delivery.kind !== 'branch'
					? 'Доступно лише при доставці у відділення.'
					: paymentOptions.find((p) => p.id === 'cod').text
		}
	}
	
	function bindFormEvents() {
		const formEl = appEl.querySelector('[data-checkout-form]')
		const addressEl = appEl.querySelector('[data-address-fields]')
		const summaryEl = appEl.querySelector('[data-checkout-summary]')
		
		formEl.addEventListener('input', (e) => {
			const target = e.target
			if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return
			if (target.type === 'radio' || !(target.id in form)) return
			form[target.id] = target.value
			if (submitted) syncValidation()
		})
		
		formEl.addEventListener('change', (e) => {
			const target = e.target
			if (!(target instanceof HTMLInputElement) || target.type !== 'radio') return
			
			if (target.name === 'delivery') {
				const prevKind = getDelivery().kind
				deliveryId = target.value
				const nextDelivery = getDelivery()
				if (nextDelivery.kind !== 'branch' && paymentId === 'cod') {
					paymentId = 'card'
				}
				syncOptionCards()
				if (prevKind !== nextDelivery.kind) {
					const errors = submitted ? validate(form, nextDelivery.kind) : {}
					addressEl.innerHTML = renderAddressFields(form, nextDelivery.kind, errors)
				}
				const { items } = getCartState()
				summaryEl.innerHTML = renderSummary(items, isFreeDelivery(items, nextDelivery))
				if (submitted) syncValidation()
			} else if (target.name === 'payment') {
				paymentId = target.value
				syncOptionCards()
			}
		})
		
		formEl.addEventListener('submit', (e) => {
			e.preventDefault()
			submitted = true
			const errors = syncValidation()
			const first = Object.keys(errors)[0]
			if (first) {
				document.getElementById(first)?.focus()
				return
			}
			
			const { items } = getCartState()
			const delivery = getDelivery()
			const subtotal = items.reduce((s, i) => s + i.qty * i.book.price, 0)
			
			order = {
				number: `PL-${String(Date.now()).slice(-6)}`,
				items: [...items],
				total: subtotal,
				freeDelivery: isFreeDelivery(items, delivery),
				form: { ...form },
				delivery,
				payment: paymentOptions.find((p) => p.id === paymentId),
			}
			clearCart()
			renderPage()
			window.scrollTo({ top: 0 })
		})
	}
	
	renderPage()
	
	return subscribeCart(({ items }, itemsChanged) => {
		if (!itemsChanged || order) return
		const summaryEl = appEl.querySelector('[data-checkout-summary]')
		if (!summaryEl || items.length === 0) {
			renderPage()
			return
		}
		
		const subtotal = items.reduce((s, i) => s + i.qty * i.book.price, 0)
		for (const o of deliveryOptions) {
			const priceEl = appEl.querySelector(`[data-delivery-price="${o.id}"]`)
			if (!priceEl) continue
			const free = subtotal >= FREE_DELIVERY_FROM && o.kind !== 'courier'
			priceEl.className = `shrink-0 text-right text-[13px] font-semibold ${free ? 'text-brand' : 'text-muted'}`
			priceEl.textContent = free ? 'Безкоштовно' : 'За тарифами'
		}
		
		summaryEl.innerHTML = renderSummary(items, isFreeDelivery(items, getDelivery()))
		if (submitted) syncValidation()
	})
}