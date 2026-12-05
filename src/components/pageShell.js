import {escapeHtml} from '../icons.js'
import {renderBreadcrumbs} from './breadcrumbs.js'

export function renderPageShell(appEl, title, content) {
	document.title = `${title} — Палітурка`
	
	appEl.innerHTML = `
    <div class="mx-auto w-full max-w-[1240px] px-5 pb-24 pt-8 md:px-8">
      ${renderBreadcrumbs([{ label: title }])}
      <article class="page-text mt-8 max-w-[720px]">
        <h1>${escapeHtml(title)}</h1>
        ${content}
      </article>
    </div>
  `
}