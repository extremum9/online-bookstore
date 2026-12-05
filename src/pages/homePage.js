import {initBookGrid} from '../components/bookGrid.js'
import {renderFeatures} from '../components/features.js'
import {renderHero} from '../components/hero.js'
import {books} from '../data.js'

export function renderHomePage(appEl) {
	document.title = 'Палітурка — онлайн-книгарня'
	
	appEl.innerHTML = `
    ${renderHero()}
    ${renderFeatures()}
    <section id="catalog" class="mx-auto w-full max-w-[1240px] scroll-mt-6 px-5 pb-24 md:px-8"></section>
  `
	
	initBookGrid(appEl.querySelector('#catalog'), {
		books,
		title: 'Каталог',
	})
}