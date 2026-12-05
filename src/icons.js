import {
	ArrowRight,
	BadgeCheck,
	Check,
	ChevronDown,
	ChevronLeft,
	ChevronRight,
	createElement,
	Minus,
	PackageCheck,
	Phone,
	Plus,
	Search,
	ShoppingBag,
	Star,
	Trash2,
	Truck,
	Wallet,
	X
} from 'lucide'

const ICONS = {
	ArrowRight,
	BadgeCheck,
	Check,
	ChevronDown,
	ChevronLeft,
	ChevronRight,
	Minus,
	PackageCheck,
	Phone,
	Plus,
	Search,
	ShoppingBag,
	Star,
	Trash2,
	Truck,
	Wallet,
	X,
}

export function iconHtml(name, className = '', attrs = {}) {
	const svg = createElement(ICONS[name])
	if (className) svg.setAttribute('class', className)
	for (const [key, value] of Object.entries(attrs)) {
		svg.setAttribute(key, String(value))
	}
	return svg.outerHTML
}

export function escapeHtml(str) {
	return String(str)
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;')
}