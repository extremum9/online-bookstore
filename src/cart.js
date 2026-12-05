import {books} from './data.js'

const STORAGE_KEY = 'paliturka-cart'

function loadCart() {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
		return books.filter((b) => saved[b.id] > 0).map((book) => ({ book, qty: saved[book.id] }))
	} catch {
		return []
	}
}

let items = loadCart()
let isOpen = false
const listeners = new Set()

function save() {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(items.map((i) => [i.book.id, i.qty]))))
}

function notify(itemsChanged = false) {
	if (itemsChanged) save()
	const state = getCartState()
	for (const fn of listeners) fn(state, itemsChanged)
}

export function getCartState() {
	return {
		items,
		count: items.reduce((sum, i) => sum + i.qty, 0),
		isOpen,
	}
}

export function subscribeCart(fn) {
	listeners.add(fn)
	return () => listeners.delete(fn)
}

export function openCart() {
	if (isOpen) return
	isOpen = true
	notify(false)
}

export function closeCart() {
	if (!isOpen) return
	isOpen = false
	notify(false)
}

export function addToCart(book) {
	items = items.some((i) => i.book.id === book.id)
		? items.map((i) => (i.book.id === book.id ? { ...i, qty: i.qty + 1 } : i))
		: [...items, { book, qty: 1 }]
	notify(true)
}

export function changeCartQty(id, qty) {
	items = items.map((i) => (i.book.id === id ? { ...i, qty: Math.max(1, qty) } : i))
	notify(true)
}

export function removeFromCart(id) {
	items = items.filter((i) => i.book.id !== id)
	notify(true)
}

export function clearCart() {
	items = []
	notify(true)
}