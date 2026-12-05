import {escapeHtml, iconHtml} from '../icons.js'

const features = [
	{ icon: 'Truck', title: 'Безкоштовна доставка', text: 'При замовленні від 1000 грн' },
	{ icon: 'PackageCheck', title: 'Надійне пакування', text: 'Дбайливо пакуємо кожну книгу' },
	{ icon: 'BadgeCheck', title: 'Гарантія якості', text: 'Тільки оригінальні видання' },
	{ icon: 'Wallet', title: 'Зручна оплата', text: 'Оплачуй замовлення зручним способом' },
]

export function renderFeatures() {
	return `
    <section aria-label="Наші переваги" class="mx-auto w-full max-w-[1240px] px-5 py-14 md:px-8">
      <ul class="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        ${features
		.map(
			({ icon, title, text }) => `
            <li class="flex items-start gap-4 bg-white p-6">
              <span class="grid size-12 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
                ${iconHtml(icon, 'size-[22px]', { 'stroke-width': 1.7, 'aria-hidden': 'true' })}
              </span>
              <div>
                <h3 class="text-[15px] font-bold text-ink">${escapeHtml(title)}</h3>
                <p class="mt-1 text-[14px] leading-snug text-muted">${escapeHtml(text)}</p>
              </div>
            </li>`,
		)
		.join('')}
      </ul>
    </section>
  `
}