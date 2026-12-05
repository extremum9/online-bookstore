import {books} from '../data.js'
import {iconHtml} from '../icons.js'
import {renderBookCover} from './bookCover.js'

const front = books.find((b) => b.id === 'dune')
const back = books.find((b) => b.id === 'thinking')

export function renderHero() {
	return `
    <section class="mx-auto w-full max-w-[1240px] px-5 pt-8 md:px-8">
      <div class="relative overflow-hidden rounded-[28px] bg-brand text-cream">
        <div class="pointer-events-none absolute -right-24 -top-24 size-[460px] rounded-full border border-white/8"></div>
        <div class="pointer-events-none absolute -right-8 -top-8 size-[300px] rounded-full border border-white/8"></div>

        <div class="relative grid items-center gap-12 px-8 py-14 md:grid-cols-[1.1fr_1fr] md:px-14 md:py-20">
          <div class="max-w-xl">
            <p class="mb-5 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.2em] text-accent">
              <span class="h-px w-8 bg-accent"></span>
              Книгарня Палітурка
            </p>
            <h1 class="font-display text-[40px] font-medium leading-[1.08] tracking-tight md:text-[56px]">
              Відкрий для себе світ нових історій
            </h1>
            <p class="mt-6 max-w-md text-[17px] leading-relaxed text-cream/75">
              Знаходь книги, які надихають, захоплюють та допомагають пізнавати нове.
            </p>
            <a
              href="/catalog"
              class="group mt-9 inline-flex h-13 items-center gap-3 rounded-full bg-cream px-7 text-[15px] font-semibold text-brand transition hover:bg-white"
            >
              Переглянути каталог
              ${iconHtml('ArrowRight', 'size-4 transition-transform group-hover:translate-x-1', { 'aria-hidden': 'true' })}
            </a>
          </div>

          <div class="flex items-start justify-center gap-6 pb-10 text-[19px] md:justify-end md:gap-8 lg:pr-6">
            <a href="/books/${front.id}" class="w-[42%] max-w-[230px] transition-transform duration-300 hover:-translate-y-1.5">
              ${renderBookCover(front, 'shadow-[0_30px_50px_-18px_rgba(0,0,0,0.55)]')}
            </a>
            <a href="/books/${back.id}" class="mt-16 w-[42%] max-w-[230px] transition-transform duration-300 hover:-translate-y-1.5">
              ${renderBookCover(back, 'shadow-[0_30px_50px_-18px_rgba(0,0,0,0.55)]')}
            </a>
          </div>
        </div>
      </div>
    </section>
  `
}