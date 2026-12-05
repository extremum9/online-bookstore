import {iconHtml} from '../icons.js'

export function renderStars(value, className = 'size-4') {
	const empty = iconHtml('Star', `${className} text-line`, { fill: 'currentColor', 'stroke-width': 0 })
	const filled = iconHtml('Star', `${className} text-accent`, { fill: 'currentColor', 'stroke-width': 0 })
	
	const stars = Array.from({ length: 5 }, (_, i) => {
		const fill = Math.max(0, Math.min(1, value - i))
		if (fill === 1) return filled
		if (fill === 0) return empty
		return `<span class="relative inline-block">${empty}<span class="absolute inset-0 overflow-hidden" style="width: ${fill * 100}%">${filled}</span></span>`
	}).join('')
	
	return `<span class="inline-flex gap-0.5" role="img" aria-label="Оцінка ${value.toFixed(1)} з 5">${stars}</span>`
}