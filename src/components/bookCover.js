import {escapeHtml} from '../icons.js'

export function renderBookCover(book, className = '') {
	const light = book.tone === 'light'
	return `
    <div class="relative aspect-[2/3] overflow-hidden rounded-[3px_8px_8px_3px] bg-line ${className}">
      <img src="${escapeHtml(book.cover)}" alt="Обкладинка книги «${escapeHtml(book.title)}»" class="absolute inset-0 size-full object-cover" loading="lazy" />
      <div class="absolute inset-x-0 top-0 px-[9%] pt-[10%] text-center">
        <p class="text-[0.58em] font-semibold uppercase tracking-[0.18em] ${light ? 'text-white/75' : 'text-ink/60'}">
          ${escapeHtml(book.author)}
        </p>
        <p class="mt-[0.5em] font-display text-[1.2em] font-semibold leading-[1.15] ${light ? 'text-white' : 'text-ink'}">
          ${escapeHtml(book.title)}
        </p>
      </div>
      <div class="pointer-events-none absolute inset-y-0 left-0 w-[6%] bg-linear-to-r from-black/25 via-white/15 to-transparent"></div>
      <div class="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-black/5"></div>
    </div>
  `
}