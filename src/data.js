import tini from './assets/covers/tini.webp'
import sad from './assets/covers/sad.webp'
import internat from './assets/covers/internat.webp'
import dune from './assets/covers/dune.webp'
import habits from './assets/covers/habits.webp'
import sapiens from './assets/covers/sapiens.webp'
import prince from './assets/covers/prince.webp'
import thinking from './assets/covers/thinking.webp'
import voroshylovhrad from './assets/covers/voroshylovhrad.webp'
import darusia from './assets/covers/darusia.webp'
import kaidash from './assets/covers/kaidash.webp'
import orwell from './assets/covers/orwell.webp'
import richDad from './assets/covers/rich-dad.webp'
import gates from './assets/covers/gates.webp'
import kotyhoroshko from './assets/covers/kotyhoroshko.webp'
import gruffalo from './assets/covers/gruffalo.webp'
import english5 from './assets/covers/english-5.webp'
import ukrainian7 from './assets/covers/ukrainian-7.webp'
import orthography from './assets/covers/orthography.webp'
import enUa from './assets/covers/en-ua.webp'

const bookList = [
	{
		id: 'tini',
		title: 'Тіні забутих предків',
		author: 'Михайло Коцюбинський',
		price: 260,
		cover: tini,
		tone: 'dark',
		category: 'fiction',
		subcategory: 'classics',
		availability: 'in',
		description:
			'Поетична повість про кохання Івана й Марічки на тлі гуцульських Карпат, де реальність переплітається з міфами та давніми віруваннями. Одна з найкрасивіших історій кохання в українській літературі.',
		publisher: 'Віват',
		year: 2023,
		pages: 176,
		coverType: 'Тверда',
		format: '130 × 200 мм',
		language: 'Українська',
		isbn: '978-617-17-0412-6',
		reviews: [
			{ name: 'Олена Коваль', rating: 5, date: '2025-09-14', text: 'Перечитала вперше після школи — і ніби відкрила книгу заново. Мова Коцюбинського неймовірна, а це видання дуже приємне в руках.' },
			{ name: 'Тарас Бойко', rating: 5, date: '2025-08-02', text: 'Чудове видання класики. Якісний папір, гарна обкладинка — купував у подарунок, а тепер хочу таку ж собі.' },
			{ name: 'Ірина Савчук', rating: 4, date: '2025-06-21', text: 'Сама повість — шедевр. Хотілося б трохи більший шрифт, але загалом дуже задоволена.' },
		],
	},
	{
		id: 'sad',
		title: 'Сад Гетсиманський',
		author: 'Іван Багряний',
		price: 420,
		cover: sad,
		tone: 'dark',
		category: 'fiction',
		subcategory: 'classics',
		availability: 'in',
		description:
			'Автобіографічний роман про арешт і допити у в’язниці НКВС наприкінці 1930-х років. Історія незламності людського духу, написана з вражаючою силою та правдивістю.',
		publisher: 'Фоліо',
		year: 2022,
		pages: 528,
		coverType: 'Тверда',
		format: '145 × 215 мм',
		language: 'Українська',
		isbn: '978-966-03-9876-2',
		reviews: [
			{ name: 'Андрій Мельник', rating: 5, date: '2025-10-03', text: 'Одна з найсильніших книг, які я читав. Важко, але неможливо відірватися. Обов’язково до прочитання кожному.' },
			{ name: 'Марта Лисенко', rating: 5, date: '2025-07-19', text: 'Читала кілька тижнів, бо після кожного розділу треба було видихнути. Дякую за швидку доставку й дбайливе пакування.' },
			{ name: 'Дмитро Петренко', rating: 5, date: '2025-05-08', text: 'Книга, яка змінює погляд на історію. Тверда обкладинка тримає форму навіть після активного читання.' },
			{ name: 'Наталія Дорош', rating: 4, date: '2025-03-27', text: 'Потужний роман. Трохи завеликий для читання в дорозі, але для такої книги це зовсім не мінус.' },
		],
	},
	{
		id: 'internat',
		title: 'Інтернат',
		author: 'Сергій Жадан',
		price: 380,
		cover: internat,
		tone: 'dark',
		category: 'fiction',
		subcategory: 'modern-prose',
		availability: 'few',
		description:
			'Шкільний учитель Паша вирушає через охоплене війною місто, щоб забрати племінника з інтернату. Роман про страх, відповідальність і те, як війна змінює людину.',
		publisher: 'Meridian Czernowitz',
		year: 2023,
		pages: 336,
		coverType: 'Тверда',
		format: '135 × 205 мм',
		language: 'Українська',
		isbn: '978-617-8024-35-7',
		reviews: [
			{ name: 'Софія Гнатюк', rating: 5, date: '2025-09-30', text: 'Жадан пише так, що відчуваєш холод і тривогу кожною клітинкою. Дуже важлива книга, яку варто прочитати.' },
			{ name: 'Максим Руденко', rating: 4, date: '2025-07-11', text: 'Сильний текст, хоча на початку довелося звикнути до стилю. Друга половина просто не відпускає.' },
			{ name: 'Юлія Вовк', rating: 5, date: '2025-04-16', text: 'Купила після того, як прочитала уривок. Не пожалкувала ані хвилини.' },
		],
	},
	{
		id: 'dune',
		title: 'Дюна',
		author: 'Френк Герберт',
		price: 590,
		cover: dune,
		tone: 'light',
		category: 'fiction',
		subcategory: 'sci-fi',
		availability: 'in',
		description:
			'На пустельній планеті Арракіс юний Пол Атрід опиняється в центрі боротьби за найцінніший ресурс у всесвіті. Епічна сага про владу, віру й екологію, що стала класикою фантастики.',
		publisher: 'КСД',
		year: 2021,
		pages: 592,
		coverType: 'Тверда',
		format: '150 × 220 мм',
		language: 'Українська',
		isbn: '978-617-12-8874-9',
		reviews: [
			{ name: 'Олег Ткачук', rating: 5, date: '2025-10-12', text: 'Нарешті прочитав книгу після фільмів — вона набагато глибша. Переклад чудовий, читається легко.' },
			{ name: 'Богдан Шевчук', rating: 5, date: '2025-08-25', text: 'Масштабний світ, продумана політика й екологія. Класика, яка не старіє.' },
			{ name: 'Ірина Савчук', rating: 4, date: '2025-06-03', text: 'Перші сто сторінок ідуть повільно через багато термінів, але потім неможливо зупинитися.' },
			{ name: 'Андрій Мельник', rating: 5, date: '2025-02-14', text: 'Купував у подарунок братові — він у захваті. Видання солідне, гарно виглядає на полиці.' },
		],
	},
	{
		id: 'habits',
		title: 'Атомні звички',
		author: 'Джеймс Клір',
		price: 350,
		cover: habits,
		tone: 'dark',
		category: 'non-fiction',
		subcategory: 'psychology',
		availability: 'in',
		description:
			'Практичний посібник про те, як маленькі щоденні зміни дають вражаючі результати. Автор пояснює, як формувати корисні звички, позбуватися шкідливих і не втрачати мотивацію.',
		publisher: 'КМ-Букс',
		year: 2022,
		pages: 320,
		coverType: 'М’яка',
		format: '145 × 215 мм',
		language: 'Українська',
		isbn: '978-966-948-512-8',
		reviews: [
			{ name: 'Наталія Дорош', rating: 5, date: '2025-10-20', text: 'Найкорисніша книга про звички, яку я читала. Багато простих порад, які реально працюють.' },
			{ name: 'Максим Руденко', rating: 5, date: '2025-09-05', text: 'Після прочитання змінив ранкову рутину — і це справді працює. Рекомендую всім, хто хоче змін без надзусиль.' },
			{ name: 'Олена Коваль', rating: 5, date: '2025-06-28', text: 'Легко читається, багато прикладів. Тепер раджу її всім друзям.' },
			{ name: 'Тарас Бойко', rating: 4, date: '2025-04-09', text: 'Корисно й по суті, хоча деякі думки повторюються. Але загалом — дуже варта уваги книга.' },
		],
	},
	{
		id: 'sapiens',
		title: 'Sapiens. Людина розумна',
		author: 'Ювал Ной Харарі',
		price: 520,
		cover: sapiens,
		tone: 'dark',
		category: 'non-fiction',
		subcategory: 'history',
		availability: 'few',
		description:
			'Захоплива історія людства — від появи Homo sapiens до сучасності. Харарі розповідає, як когнітивна, аграрна та наукова революції сформували світ, у якому ми живемо.',
		publisher: 'BookChef',
		year: 2023,
		pages: 480,
		coverType: 'Тверда',
		format: '150 × 220 мм',
		language: 'Українська',
		isbn: '978-617-548-164-3',
		reviews: [
			{ name: 'Дмитро Петренко', rating: 5, date: '2025-09-17', text: 'Захоплива книга, яка змушує по-новому подивитися на історію людства. Читав з олівцем у руках.' },
			{ name: 'Юлія Вовк', rating: 4, date: '2025-07-02', text: 'Цікаво та легко написано, хоча з деякими висновками автора я не погоджуюся. Але думати змушує точно.' },
			{ name: 'Богдан Шевчук', rating: 5, date: '2025-03-11', text: 'Одна з тих книг, які хочеться обговорювати. Дуже якісне видання.' },
		],
	},
	{
		id: 'prince',
		title: 'Маленький принц',
		author: 'Антуан де Сент-Екзюпері',
		price: 210,
		cover: prince,
		tone: 'light',
		category: 'kids',
		subcategory: 'fairy-tales',
		availability: 'in',
		description:
			'Мудра та зворушлива казка про Маленького принца, який мандрує планетами й відкриває справжню цінність дружби та любові. Книга для читачів будь-якого віку.',
		publisher: 'А-ба-ба-га-ла-ма-га',
		year: 2022,
		pages: 112,
		coverType: 'Тверда',
		format: '170 × 240 мм',
		language: 'Українська',
		isbn: '978-617-585-231-3',
		reviews: [
			{ name: 'Марта Лисенко', rating: 5, date: '2025-10-08', text: 'Читаємо з донькою перед сном. Чудові ілюстрації та якісний друк — книга, яка залишиться в родині назавжди.' },
			{ name: 'Олег Ткачук', rating: 5, date: '2025-08-14', text: 'Перечитую щороку і щоразу знаходжу щось нове. Це видання — справжня прикраса полиці.' },
			{ name: 'Софія Гнатюк', rating: 5, date: '2025-05-23', text: 'Купила в подарунок хрещениці. Пакування було ідеальним, книга приїхала без жодної подряпини.' },
		],
	},
	{
		id: 'thinking',
		title: 'Мислення швидке й повільне',
		author: 'Деніел Канеман',
		price: 480,
		cover: thinking,
		tone: 'dark',
		category: 'non-fiction',
		subcategory: 'psychology',
		availability: 'in',
		description:
			'Нобелівський лауреат розповідає про дві системи мислення — швидку інтуїтивну та повільну раціональну — і про те, як вони впливають на наші щоденні рішення.',
		publisher: 'Наш формат',
		year: 2023,
		pages: 512,
		coverType: 'Тверда',
		format: '145 × 215 мм',
		language: 'Українська',
		isbn: '978-617-7682-54-1',
		reviews: [
			{ name: 'Андрій Мельник', rating: 5, date: '2025-09-26', text: 'Фундаментальна книга про те, як ми ухвалюємо рішення. Після неї помічаєш когнітивні пастки всюди.' },
			{ name: 'Ірина Савчук', rating: 4, date: '2025-07-30', text: 'Дуже цікаво, але читати варто повільно — матеріал насичений. Не для читання на бігу.' },
			{ name: 'Тарас Бойко', rating: 4, date: '2025-05-15', text: 'Чимало досліджень і прикладів. Місцями важкувато, проте воно того варте.' },
			{ name: 'Наталія Дорош', rating: 5, date: '2025-02-02', text: 'Одна з найкращих книг з психології, які я читала. Рекомендую всім, хто працює з людьми.' },
		],
	},
	{
		id: 'voroshylovhrad',
		title: 'Ворошиловград',
		author: 'Сергій Жадан',
		price: 360,
		cover: voroshylovhrad,
		tone: 'dark',
		category: 'fiction',
		subcategory: 'modern-prose',
		availability: 'in',
		description:
			'Герман повертається до рідного містечка на сході України, щоб розібратися з бензоколонкою брата, і несподівано опиняється в центрі боротьби за власне минуле. Роман про дружбу, вірність і дім.',
		publisher: 'Meridian Czernowitz',
		year: 2022,
		pages: 448,
		coverType: 'Тверда',
		format: '135 × 205 мм',
		language: 'Українська',
		isbn: '978-617-8024-12-8',
		reviews: [
			{ name: 'Максим Руденко', rating: 5, date: '2025-09-12', text: 'Найкращий роман Жадана, як на мене. Атмосфера степу та літа відчувається на кожній сторінці.' },
			{ name: 'Юлія Вовк', rating: 5, date: '2025-06-30', text: 'Читала й не могла відірватися. Дуже кінематографічна книга, хочеться перечитувати.' },
			{ name: 'Олег Ткачук', rating: 4, date: '2025-03-19', text: 'Потужна історія, хоча стиль місцями складний. Але кінцівка того варта.' },
		],
	},
	{
		id: 'darusia',
		title: 'Солодка Даруся',
		author: 'Марія Матіос',
		price: 300,
		cover: darusia,
		tone: 'dark',
		category: 'fiction',
		subcategory: 'modern-prose',
		availability: 'in',
		description:
			'Драма буковинського села, у якій історія ХХ століття ламає людські долі. Пронизлива розповідь про жінку, яка мовчить, бо пам’ятає забагато.',
		publisher: 'Піраміда',
		year: 2021,
		pages: 224,
		coverType: 'Тверда',
		format: '130 × 200 мм',
		language: 'Українська',
		isbn: '978-966-441-571-1',
		reviews: [
			{ name: 'Ірина Савчук', rating: 5, date: '2025-10-05', text: 'Одна з найсильніших українських книг. Плакала над останніми розділами.' },
			{ name: 'Наталія Дорош', rating: 5, date: '2025-08-17', text: 'Мова Матіос — окрема насолода. Книга, яку варто мати вдома.' },
			{ name: 'Софія Гнатюк', rating: 5, date: '2025-05-02', text: 'Прочитала за один вечір. Дуже глибока й болюча історія.' },
			{ name: 'Тарас Бойко', rating: 4, date: '2025-01-24', text: 'Важка, але дуже важлива книга про нашу історію.' },
		],
	},
	{
		id: 'kaidash',
		title: 'Кайдашева сім’я',
		author: 'Іван Нечуй-Левицький',
		price: 190,
		cover: kaidash,
		tone: 'dark',
		category: 'fiction',
		subcategory: 'classics',
		availability: 'in',
		description:
			'Класична повість про родину Кайдашів, де дрібні суперечки переростають у справжні сімейні війни. Дотепна, жива й напрочуд сучасна.',
		publisher: 'Знання',
		year: 2022,
		pages: 192,
		coverType: 'М’яка',
		format: '125 × 200 мм',
		language: 'Українська',
		isbn: '978-617-07-0936-8',
		reviews: [
			{ name: 'Олена Коваль', rating: 5, date: '2025-09-08', text: 'Перечитала з дорослим поглядом — сміялася вголос. Справжня класика гумору.' },
			{ name: 'Дмитро Петренко', rating: 4, date: '2025-06-14', text: 'Гарне недороге видання для школи. Шрифт зручний для читання.' },
			{ name: 'Марта Лисенко', rating: 4, date: '2025-02-27', text: 'Купували дитині за шкільною програмою, але я й сама залюбки перечитала.' },
		],
	},
	{
		id: 'orwell',
		title: '1984',
		author: 'Джордж Орвелл',
		price: 320,
		cover: orwell,
		tone: 'light',
		category: 'fiction',
		subcategory: 'sci-fi',
		availability: 'in',
		description:
			'Антиутопія про тоталітарну державу, де Великий Брат стежить за кожним, а правду переписують щодня. Роман-попередження, який сьогодні звучить актуальніше, ніж будь-коли.',
		publisher: 'КСД',
		year: 2021,
		pages: 320,
		coverType: 'М’яка',
		format: '125 × 195 мм',
		language: 'Українська',
		isbn: '978-617-12-8530-4',
		reviews: [
			{ name: 'Богдан Шевчук', rating: 5, date: '2025-10-15', text: 'Моторошно, наскільки ця книга актуальна. Обов’язкова до прочитання.' },
			{ name: 'Андрій Мельник', rating: 5, date: '2025-07-21', text: 'Перечитую втретє, і щоразу вона б’є по-новому. Хороший переклад.' },
			{ name: 'Юлія Вовк', rating: 5, date: '2025-04-03', text: 'Після цієї книги по-іншому дивишся на новини та пропаганду.' },
		],
	},
	{
		id: 'rich-dad',
		title: 'Багатий тато, бідний тато',
		author: 'Роберт Кійосакі',
		price: 290,
		cover: richDad,
		tone: 'light',
		category: 'non-fiction',
		subcategory: 'business',
		availability: 'in',
		description:
			'Історія про двох «татів» із різним ставленням до грошей і про те, чого не вчать у школі. Проста й мотивуюча книга про фінансову грамотність.',
		publisher: 'Фабула',
		year: 2022,
		pages: 240,
		coverType: 'М’яка',
		format: '145 × 215 мм',
		language: 'Українська',
		isbn: '978-617-522-072-3',
		reviews: [
			{ name: 'Максим Руденко', rating: 4, date: '2025-09-01', text: 'Хороший старт для тих, хто тільки починає думати про фінанси. Без складних термінів.' },
			{ name: 'Олена Коваль', rating: 5, date: '2025-06-09', text: 'Змінила моє ставлення до грошей. Подарувала вже трьом друзям.' },
			{ name: 'Олег Ткачук', rating: 4, date: '2025-02-11', text: 'Деякі ідеї спірні, але мотивує однозначно.' },
		],
	},
	{
		id: 'gates',
		title: 'Брама Європи',
		author: 'Сергій Плохій',
		price: 450,
		cover: gates,
		tone: 'dark',
		category: 'non-fiction',
		subcategory: 'history',
		availability: 'few',
		description:
			'Історія України від Геродота до наших днів, розказана гарвардським професором. Чітка, захоплива й збалансована розповідь про те, як формувалася українська нація.',
		publisher: 'КСД',
		year: 2023,
		pages: 496,
		coverType: 'Тверда',
		format: '150 × 220 мм',
		language: 'Українська',
		isbn: '978-617-12-9921-9',
		reviews: [
			{ name: 'Дмитро Петренко', rating: 5, date: '2025-10-10', text: 'Найкраща книга з історії України, яку я читав. Легко і без зайвого пафосу.' },
			{ name: 'Наталія Дорош', rating: 5, date: '2025-08-04', text: 'Чудово структурована, читається як роман. Рекомендую всім.' },
			{ name: 'Тарас Бойко', rating: 4, date: '2025-05-26', text: 'Дуже інформативно. Хотілося б більше карт, але це дрібниця.' },
			{ name: 'Софія Гнатюк', rating: 5, date: '2025-01-18', text: 'Купувала в подарунок батькові — він у захваті.' },
		],
	},
	{
		id: 'kotyhoroshko',
		title: 'Котигорошко',
		author: 'Українська народна казка',
		price: 160,
		cover: kotyhoroshko,
		tone: 'dark',
		category: 'kids',
		subcategory: 'fairy-tales',
		availability: 'in',
		description:
			'Улюблена народна казка про хлопця-богатиря, який народився з горошинки та визволив сестру й братів від Змія. Видання з яскравими ілюстраціями в народному стилі.',
		publisher: 'Віват',
		year: 2023,
		pages: 32,
		coverType: 'Тверда',
		format: '215 × 285 мм',
		language: 'Українська',
		isbn: '978-617-17-0577-2',
		reviews: [
			{ name: 'Марта Лисенко', rating: 5, date: '2025-09-22', text: 'Неймовірні ілюстрації! Син розглядає кожну сторінку.' },
			{ name: 'Ірина Савчук', rating: 5, date: '2025-04-28', text: 'Великий формат, щільні сторінки — ідеально для малечі.' },
		],
	},
	{
		id: 'gruffalo',
		title: 'Груфало',
		author: 'Джулія Дональдсон',
		price: 240,
		cover: gruffalo,
		tone: 'light',
		category: 'kids',
		subcategory: 'toddlers',
		availability: 'in',
		description:
			'Кмітливе мишеня гуляє лісом і вигадує страшне чудовисько Груфало, щоб відлякати хижаків. Але що, коли воно існує насправді? Віршована історія для малят від 3 років.',
		publisher: 'Читаріум',
		year: 2022,
		pages: 32,
		coverType: 'Тверда',
		format: '245 × 280 мм',
		language: 'Українська',
		isbn: '978-617-7314-08-7',
		reviews: [
			{ name: 'Софія Гнатюк', rating: 5, date: '2025-10-01', text: 'Донька знає напам’ять уже після тижня читання. Чудовий переклад віршів!' },
			{ name: 'Олег Ткачук', rating: 5, date: '2025-07-07', text: 'Улюблена книжка перед сном. Читаємо щовечора.' },
			{ name: 'Наталія Дорош', rating: 5, date: '2025-03-15', text: 'Ідеальний подарунок для малюка. Дуже якісний друк.' },
		],
	},
	{
		id: 'english-5',
		title: 'Англійська мова. 5 клас',
		author: 'Оксана Карпюк',
		price: 340,
		cover: english5,
		tone: 'light',
		category: 'education',
		subcategory: 'textbooks',
		availability: 'in',
		description:
			'Підручник для 5 класу відповідно до програми Нової української школи. Сучасні тексти, діалоги та завдання для розвитку всіх мовленнєвих навичок.',
		publisher: 'Астон',
		year: 2022,
		pages: 256,
		coverType: 'Тверда',
		format: '205 × 280 мм',
		language: 'Англійська, українська',
		isbn: '978-966-308-842-0',
		reviews: [
			{ name: 'Марта Лисенко', rating: 5, date: '2025-08-28', text: 'Замовили до школи, приїхав за два дні. Новий, без жодних пошкоджень.' },
			{ name: 'Андрій Мельник', rating: 4, date: '2025-08-19', text: 'Хороший підручник, дитині цікаво. Добре, що є QR-коди з аудіо.' },
		],
	},
	{
		id: 'ukrainian-7',
		title: 'Українська мова. 7 клас',
		author: 'Олександр Авраменко',
		price: 310,
		cover: ukrainian7,
		tone: 'dark',
		category: 'education',
		subcategory: 'textbooks',
		availability: 'in',
		description:
			'Підручник для 7 класу закладів загальної середньої освіти. Чітко структурований матеріал, правила з прикладами та різнорівневі вправи.',
		publisher: 'Грамота',
		year: 2024,
		pages: 240,
		coverType: 'Тверда',
		format: '170 × 240 мм',
		language: 'Українська',
		isbn: '978-966-349-912-7',
		reviews: [
			{ name: 'Тарас Бойко', rating: 4, date: '2025-08-30', text: 'Саме те видання, що потрібне за програмою. Доставили швидко.' },
			{ name: 'Олена Коваль', rating: 5, date: '2025-08-12', text: 'Зручно, що можна купити онлайн і не шукати по книгарнях.' },
		],
	},
	{
		id: 'orthography',
		title: 'Орфографічний словник української мови',
		author: 'Колектив авторів',
		price: 280,
		cover: orthography,
		tone: 'light',
		category: 'education',
		subcategory: 'dictionaries',
		availability: 'in',
		description:
			'Понад 120 000 слів за чинною редакцією «Українського правопису». Незамінний помічник для школярів, студентів і всіх, хто пише українською.',
		publisher: 'Перун',
		year: 2023,
		pages: 800,
		coverType: 'Тверда',
		format: '130 × 200 мм',
		language: 'Українська',
		isbn: '978-966-569-421-2',
		reviews: [
			{ name: 'Юлія Вовк', rating: 5, date: '2025-09-18', text: 'Працюю редакторкою — словник завжди під рукою. Відповідає новому правопису.' },
			{ name: 'Богдан Шевчук', rating: 5, date: '2025-04-07', text: 'Компактний, але дуже повний. Якісна палітурка.' },
		],
	},
	{
		id: 'en-ua',
		title: 'Англо-український словник',
		author: 'Колектив авторів',
		price: 260,
		cover: enUa,
		tone: 'dark',
		category: 'education',
		subcategory: 'dictionaries',
		availability: 'few',
		description:
			'Сучасний словник на 100 000 слів і словосполучень з транскрипцією та прикладами вживання. Підходить для школярів, студентів і тих, хто вивчає мову самостійно.',
		publisher: 'Арій',
		year: 2022,
		pages: 640,
		coverType: 'Тверда',
		format: '120 × 170 мм',
		language: 'Англійська, українська',
		isbn: '978-617-7206-58-6',
		reviews: [
			{ name: 'Дмитро Петренко', rating: 5, date: '2025-09-29', text: 'Зручний формат, багато прикладів. Купив синові до університету.' },
			{ name: 'Ірина Савчук', rating: 4, date: '2025-06-20', text: 'Хороший словник, але шрифт дрібнуватий.' },
			{ name: 'Максим Руденко', rating: 5, date: '2025-02-05', text: 'Транскрипція та приклади — саме те, що потрібно для навчання.' },
		],
	},
]

export const books = bookList.map((b) => ({
	...b,
	rating: b.reviews.reduce((sum, r) => sum + r.rating, 0) / b.reviews.length,
}))

export const getBook = (id) => books.find((b) => b.id === id)

const normalize = (s) =>
	s
		.toLocaleLowerCase('uk-UA')
		.replace(/[’'ʼ`]/g, '')
		.replace(/\s+/g, ' ')
		.trim()

export function searchBooks(query) {
	const words = normalize(query).split(' ').filter(Boolean)
	if (words.length === 0) return []
	return books.filter((book) => {
		const { category, subcategory } = getBookCategory(book)
		const haystack = normalize(
			[book.title, book.author, book.publisher, category?.label, subcategory?.label].join(' '),
		)
		return words.every((w) => haystack.includes(w))
	})
}

const category = (label, slug, children) => ({
	label,
	slug,
	href: `/catalog/${slug}`,
	children: children.map(([childLabel, childSlug]) => ({
		label: childLabel,
		slug: childSlug,
		href: `/catalog/${slug}/${childSlug}`,
	})),
})

export const categories = [
	category('Художня література', 'fiction', [
		['Сучасна проза', 'modern-prose'],
		['Класична література', 'classics'],
		['Фантастика', 'sci-fi'],
	]),
	category('Нон-фікшн', 'non-fiction', [
		['Психологія та саморозвиток', 'psychology'],
		['Бізнес та фінанси', 'business'],
		['Історія', 'history'],
	]),
	category('Дитяча література', 'kids', [
		['Казки', 'fairy-tales'],
		['Книги для найменших', 'toddlers'],
	]),
	category('Навчальна література', 'education', [
		['Шкільні підручники', 'textbooks'],
		['Довідники та словники', 'dictionaries'],
	]),
]

export const formatPrice = (value) => `${value.toLocaleString('uk-UA')} грн`

export const FREE_DELIVERY_FROM = 1000

export function getBookCategory(book) {
	const category = categories.find((c) => c.slug === book.category)
	const subcategory = category?.children.find((s) => s.slug === book.subcategory)
	return { category, subcategory }
}

export const plural = (n, [one, few, many]) => {
	const mod10 = n % 10
	const mod100 = n % 100
	if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`
	if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`
	return `${n} ${many}`
}

export const pluralReviews = (n) => plural(n, ['відгук', 'відгуки', 'відгуків'])

export const infoLinks = [
	{ label: 'Про нас', to: '/about' },
	{ label: 'Доставка та оплата', to: '/delivery' },
	{ label: 'Повернення', to: '/returns' },
	{ label: 'Контакти', to: '/contacts' },
]

export const store = {
	phone: '+380 44 123 45 67',
	phoneHref: 'tel:+380441234567',
	email: 'paliturka.ua@gmail.com',
	address: 'м. Київ, вул. Ярославів Вал, 15',
	mapQuery: 'Київ, вулиця Ярославів Вал, 15',
	schedule: [
		{ days: 'Понеділок – П’ятниця', hours: '09:00 – 19:00' },
		{ days: 'Субота', hours: '10:00 – 16:00' },
		{ days: 'Неділя', hours: 'Вихідний' },
	],
}