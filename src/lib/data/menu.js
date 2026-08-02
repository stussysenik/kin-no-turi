/**
 * The menu, transcribed.
 *
 * Every name, description and price below was read off a screenshot of the shop's own
 * ordering surface; `src` on each section names which one. Descriptions that the live
 * surface itself truncates with an ellipsis are kept truncated — completing someone
 * else's sentence about their own food is inventing it.
 *
 * Prices are integer cents. A float price is a rounding bug waiting for a tax line, and
 * a restaurant is the worst possible place to find one.
 *
 * FOUR SECTIONS ARE MISSING and they are named, not omitted: Tonkotsu (Pork bone),
 * Shifudo (Seafood), Rice Bowls, and the rest of Dessert. The ordering surface paginates
 * and no screenshot covers them. They are filed to the CONTENT sitting in
 * `tasks/state.json` — one screenshot closes all four.
 */

/** @typedef {{ name: string, jp?: string, desc?: string, price: number, priceTo?: number, truncated?: boolean }} Item */
/** @typedef {{ id: string, label: string, jp: string, note?: string, src: string, verified: boolean, items: Item[] }} Section */

/** @type {Section[]} */
export const sections = [
	{
		id: 'appetizers',
		label: 'Appetizers',
		jp: '前菜',
		src: 'Downloads/SCR-20260802-circ.png',
		verified: true,
		items: [
			{
				name: 'Takoyaki',
				jp: 'たこ焼き',
				desc: 'Fried octopus balls drizzled in okonomiyaki sauce, Japanese mayo, and topped with bonito and nori flakes.',
				price: 795
			},
			{ name: 'Wakame Salad', jp: 'わかめサラダ', price: 600 },
			{
				name: 'Fried Squid Legs',
				jp: 'げそ唐揚げ',
				desc: 'Seasoned fried squid legs with spicy mayo.',
				price: 1200
			},
			{
				name: 'Spicy Cucumber',
				jp: 'きゅうりの辛子和え',
				desc: 'Indulge in the refreshing flavors of our Spicy Cucumber dish. We start with fresh, crisp cucumber slices and pair them with our house-made spicy',
				price: 795,
				truncated: true
			},
			{
				name: 'Tori Kara-Age',
				jp: '鶏の唐揚げ',
				desc: 'Japanese style fried chicken served with Yuzu salt.',
				price: 1195
			},
			{
				name: 'Gyoza',
				jp: '餃子',
				desc: 'Indulge in the mouthwatering flavors of our delectable gyoza. Made with your choice of succulent chicken or fresh vegetables, these dumplings',
				price: 1095,
				priceTo: 1695,
				truncated: true
			},
			{
				name: 'Edamame',
				jp: '枝豆',
				desc: 'Edamame steamed soy beans with sea salt.',
				price: 600,
				priceTo: 700
			},
			{
				name: 'French Fries',
				jp: 'フライドポテト',
				desc: 'Crispy seasoned fries, topped with a mix of seven different peppers for a delightful kick of flavor and heat.',
				price: 1000
			}
		]
	},
	{
		id: 'tori-paitan',
		label: 'Tori Paitan Ramen',
		jp: '鶏白湯',
		note: 'Chicken',
		src: 'Downloads/SCR-20260802-cirs.png',
		verified: true,
		items: [
			{
				name: 'Honey Miso Ramen',
				jp: 'ハニー味噌',
				desc: 'Indulge in the rich and flavorful Honey Miso Ramen, a culinary masterpiece made with our house-made chicken broth and sweet hone',
				price: 1795,
				truncated: true
			},
			{
				name: 'Spicy Miso Ramen',
				jp: '辛味噌',
				desc: 'Indulge in the tantalizing flavors of our Spicy Miso Ramen. Our house-made chicken broth is expertly infused with our special spicy miso paste,',
				price: 1795,
				truncated: true
			},
			{
				name: 'Wonton Paitan',
				jp: 'ワンタン白湯',
				desc: 'A bowl of creamy chicken broth, garnished with green onion, cabbage, and bok choy or yu choy, featuring shrimp wontons or chicken gyoza, an',
				price: 1795,
				truncated: true
			},
			{
				name: "Nin'niku Ramen",
				jp: 'にんにく',
				desc: "Our Spicy Nin'niku Garlic Ramen features a rich, spicy garlic broth, tender ramen noodles, and your choice of protein, all garnished with fresh",
				price: 1295,
				truncated: true
			}
		]
	},
	{
		id: 'yasai',
		label: 'Yasai Ramen',
		jp: '野菜',
		note: 'Veggie',
		src: 'Downloads/SCR-20260802-cirs.png',
		verified: true,
		items: [
			{
				name: 'Yasai Paitan',
				jp: '野菜白湯',
				desc: 'A rich plant-based honey miso broth envelopes tender kale noodles, complemented by sweet corn, crisp cabbage, Bok choi, and aromatic green onions. Finished with fried tofu',
				price: 1695,
				truncated: true
			},
			{
				name: 'Yasai Spicy Miso',
				jp: '野菜辛味噌',
				desc: 'Aka Maru features a plant-based creamy spicy miso broth, complemented by menma, green onion, red ginger, Bok choi or Yu choi',
				price: 1895,
				truncated: true
			},
			{
				name: 'Kale Wonton Paitan',
				jp: 'ケールワンタン',
				desc: 'A vibrant bowl of kale noodles and plant-based gyoza in a rich miso broth, complemented by crunchy cabbage, fresh green onions, and your choice of bok choi or',
				price: 2195,
				truncated: true
			},
			{
				name: 'Yasai Nin ni ku Garlic',
				jp: '野菜にんにく',
				desc: 'Plant-based miso broth enriched with garlic butter, featuring a medley of green onion, cabbage, bok choy or yu choy, and creamy avocado. Customize your spice level from',
				price: 2195,
				truncated: true
			}
		]
	},
	{
		id: 'dessert',
		label: 'Dessert',
		jp: 'デザート',
		src: 'Downloads/SCR-20260802-cisv.png',
		verified: true,
		items: [{ name: 'Mango Pops Ice Cream', jp: 'マンゴーアイス', desc: 'Mini frozen mango pops', price: 1045 }]
	},
	{
		id: 'drink',
		label: 'Drink',
		jp: 'お飲み物',
		note: 'Available 11:30 am – 9:29 pm',
		src: 'Downloads/SCR-20260802-cisv.png',
		verified: true,
		items: [
			{ name: 'Can Soda', price: 350 },
			{ name: 'Japanese Iced Tea and Lemonade', jp: 'アイスティー', price: 590, priceTo: 690 },
			{ name: 'Ramune Original Soda', jp: 'ラムネ', price: 450 }
		]
	}
];

/**
 * Sections the ordering surface lists but no screenshot reaches. Rendered on `/menu` as
 * named rows with no items — an empty surface shows its real structure with zero rows,
 * never a sentence about the future. See CLAUDE.md § Face Law.
 */
export const sectionsPending = [
	{ id: 'tonkotsu', label: 'Tonkotsu Ramen', jp: '豚骨', note: 'Pork bone' },
	{ id: 'shifudo', label: 'Shifudo Ramen', jp: 'シーフード', note: 'Seafood' },
	{ id: 'rice', label: 'Rice Bowls', jp: '丼', note: '' }
];

/**
 * Cents to a display string. One function, so a price is formatted identically on the
 * one-pager, the menu, and any future receipt — a price rendered two ways is two prices.
 *
 * @param {number} cents
 * @param {number} [to] upper bound of a range
 */
export function price(cents, to) {
	const one = (/** @type {number} */ c) =>
		(c / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
	return to ? `${one(cents)} – ${one(to)}` : one(cents);
}

/** Total items on the menu — derived at read time, never written down. */
export const itemCount = sections.reduce((n, s) => n + s.items.length, 0);
