export function renderLogo({ inverted = false } = {}) {
	return `
    <a
      href="/"
      aria-label="Палітурка — на головну"
      class="inline-block shrink-0 font-display text-[22px] font-semibold tracking-tight ${inverted ? 'text-cream' : 'text-brand'}"
    >
      Палітурка
    </a>
  `
}