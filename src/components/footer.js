import {escapeHtml} from '../icons.js'
import {renderLogo} from './logo.js'

const columns = [
	{
		title: 'Каталог',
		links: [
			{ label: 'Художня література', href: '/catalog/fiction' },
			{ label: 'Нон-фікшн', href: '/catalog/non-fiction' },
			{ label: 'Дитяча література', href: '/catalog/kids' },
			{ label: 'Навчальна література', href: '/catalog/education' },
		],
	},
	{
		title: 'Покупцям',
		links: [
			{ label: 'Доставка та оплата', href: '/delivery' },
			{ label: 'Повернення', href: '/returns' },
		],
	},
	{
		title: 'Компанія',
		links: [
			{ label: 'Про нас', href: '/about' },
			{ label: 'Контакти', href: '/contacts' },
		],
	},
]

const socials = [
	{
		label: 'Instagram',
		href: 'https://instagram.com',
		icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="size-[18px]" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>`,
	},
	{
		label: 'Facebook',
		href: 'https://facebook.com',
		icon: `<svg viewBox="0 0 24 24" fill="currentColor" class="size-[18px]" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.6V14h2.8v8h3.1Z" /></svg>`,
	},
	{
		label: 'Telegram',
		href: 'https://t.me',
		icon: `<svg viewBox="0 0 24 24" fill="currentColor" class="size-[18px]" aria-hidden="true"><path d="M21.2 4.2 2.9 11.3c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.5c.2.6.1.9.8.9.5 0 .7-.2 1-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.5c.3-1.3-.5-1.8-1.6-1.4ZM9.9 14.6l-.4 3.9-1.4-4.6 10.6-6.7c.5-.3.9-.1.5.2l-9.3 7.2Z" /></svg>`,
	},
	{
		label: 'YouTube',
		href: 'https://youtube.com',
		icon: `<svg viewBox="0 0 24 24" fill="currentColor" class="size-[18px]" aria-hidden="true"><path d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.7 4.7 12 4.7 12 4.7s-6.7 0-8.5.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 4.8 2.8 2.8 0 0 0 2 2c1.8.5 8.5.5 8.5.5s6.7 0 8.5-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-4.8ZM9.8 15V9l5.6 3-5.6 3Z" /></svg>`,
	},
]

export function initFooter(footerEl) {
	const year = new Date().getFullYear()
	
	footerEl.innerHTML = `
    <div class="mx-auto grid w-full max-w-[1240px] gap-12 px-5 py-16 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:px-8">
      <div class="max-w-xs">
        ${renderLogo({ inverted: true })}
        <p class="mt-5 text-[14px] leading-relaxed">
          Незалежна онлайн-книгарня. Добираємо книги, які хочеться перечитувати.
        </p>
        <ul class="mt-6 flex gap-2.5">
          ${socials
		.map(
			(s) => `
              <li>
                <a
                  href="${s.href}"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="${escapeHtml(s.label)}"
                  class="grid size-10 place-items-center rounded-full border border-white/15 text-cream/80 transition hover:border-cream hover:bg-cream hover:text-brand"
                >
                  ${s.icon}
                </a>
              </li>`,
		)
		.join('')}
        </ul>
      </div>

      ${columns
		.map(
			(col) => `
          <nav aria-label="${escapeHtml(col.title)}">
            <h3 class="text-[13px] font-bold uppercase tracking-[0.16em] text-cream">${escapeHtml(col.title)}</h3>
            <ul class="mt-5 space-y-3 text-[14px]">
              ${col.links
				.map(
					(l) => `
                  <li>
                    <a href="${l.href}" class="transition-colors hover:text-white">${escapeHtml(l.label)}</a>
                  </li>`,
				)
				.join('')}
            </ul>
          </nav>`,
		)
		.join('')}
    </div>

    <div class="border-t border-white/10">
      <div class="mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-4 px-5 py-6 text-[13px] md:px-8">
        <p>© ${year} Палітурка. Усі права захищені.</p>
        <ul class="flex gap-6">
          <li><a href="#privacy" class="transition-colors hover:text-white">Політика конфіденційності</a></li>
          <li><a href="#offer" class="transition-colors hover:text-white">Публічна оферта</a></li>
        </ul>
      </div>
    </div>
  `
}