import {escapeHtml, iconHtml} from '../icons.js'

export function renderBreadcrumbs(items) {
	const all = [{ label: 'Головна', to: '/' }, ...items]
	const separator = `<li aria-hidden="true">${iconHtml('ChevronRight', 'size-3.5')}</li>`
	
	return `
    <nav aria-label="Хлібні крихти">
      <ol class="flex flex-wrap items-center gap-2 text-[13px] text-muted">
        ${all
		.map((c, i) => {
			const last = i === all.length - 1
			const content =
				!last && c.to
					? `<a href="${escapeHtml(c.to)}" class="transition-colors hover:text-brand">${escapeHtml(c.label)}</a>`
					: escapeHtml(c.label)
			
			return `<li${last ? ' aria-current="page" class="text-ink"' : ''}>${content}</li>`
		})
		.join(separator)}
      </ol>
    </nav>
  `
}