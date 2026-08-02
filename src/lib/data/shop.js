/**
 * The shop itself — identity, contact, hours, and the route map.
 *
 * Every string here is transcribed from the live site, and the `src` field on each block
 * names the screenshot it was read off so the next session can check it without asking
 * the owner again. `verified: false` marks a fact that is plausible but unread; the
 * `content` gate in `verify.sh` counts those and prints them by name, so an unverified
 * price can ship to a review but can never ship silently.
 */

export const shop = {
	name: 'Kin No Tori',
	kind: 'Ramen Bar',
	/** 金の鳥 — golden bird. The name is the whole reason gold is the accent. */
	kana: 'きんのとり',
	kanji: '金の鳥',
	/** Their own hero line, verbatim. Left in kana: it is their voice, not ours. */
	hero: 'おいしいラーメン',
	heroRoman: 'oishii rāmen',
	verified: true,
	src: 'Downloads/SCR-20260802-cinb.png'
};

export const location = {
	label: 'Atlanta',
	name: 'Kin No Tori Ramen Bar Atlanta',
	street: '650 Ponce de Leon Ave NE Ste 810A',
	city: 'Atlanta',
	region: 'Georgia',
	postal: '30308',
	phone: '(678) 622-1718',
	phoneHref: 'tel:+16786221718',
	email: 'seank@kinnotori.com',
	maps: 'https://maps.google.com/?q=650+Ponce+de+Leon+Ave+NE+Ste+810A+Atlanta+GA+30308',
	/** Theirs, verbatim, and the single most useful sentence on their whole site. */
	note: 'Kitchen closes 30 minutes before closing time.',
	verified: true,
	src: 'Downloads/SCR-20260802-ciwk.png'
};

/**
 * A second location appears in search results (4180 Old Milton Pkwy, Alpharetta) and the
 * shop runs `alpharetta.kinnotori.com`, but no screenshot confirms its hours or its own
 * phone number — the number search returned is the Atlanta one, which is exactly the kind
 * of copied field that gets a customer sent to the wrong counter. Filed to CONTENT.
 */
export const locationsPending = [
	{ label: 'Alpharetta', street: '4180 Old Milton Pkwy, Ste 1-H', verified: false }
];

/** Opening hours. `close` is the door; the kitchen stops 30 minutes earlier. */
export const hours = [
	{ day: 'Monday', short: 'Mon', open: '11:30', close: '21:30' },
	{ day: 'Tuesday', short: 'Tue', open: '11:30', close: '21:30' },
	{ day: 'Wednesday', short: 'Wed', open: '11:30', close: '21:30' },
	{ day: 'Thursday', short: 'Thu', open: '11:30', close: '21:30' },
	{ day: 'Friday', short: 'Fri', open: '11:30', close: '22:00' },
	{ day: 'Saturday', short: 'Sat', open: '11:30', close: '22:00' },
	{ day: 'Sunday', short: 'Sun', open: '12:00', close: '21:00' }
];

export const hoursVerified = { verified: true, src: 'Downloads/SCR-20260802-ciwk.png' };

/**
 * The route map, and the reorganisation is the pitch.
 *
 * Their nav today is HOME · ORDER ONLINE · SOCIAL · CONTACT · GIFT CARDS — five entries
 * of which three are transactions and none is the food. A first-time arrival cannot find
 * what is in a bowl without entering an ordering flow that asks for a delivery address
 * before it will show a menu.
 *
 * This map answers the questions in the order a person actually asks them: what is it
 * (Menu), when (Calendar), where (Visit), then the two transactions. `Home` is not an
 * entry — the mark is the way home, as it is in every tool the Face Law names.
 */
export const routes = [
	{ href: '/menu', label: 'Menu', note: 'Every bowl, by broth' },
	{ href: '/calendar', label: 'Calendar', note: 'The week at the counter' },
	{ href: '/visit', label: 'Visit', note: 'Hours, address, the room' },
	{ href: '/order', label: 'Order', note: 'Pickup and delivery' },
	{ href: '/gift', label: 'Gift', note: 'Vouchers, any amount' }
];

/** Where their live site's transactions actually go. Left pointing at the real thing. */
export const external = {
	order: 'https://www.kinnotori.com/s/order',
	gift: 'https://www.kinnotori.com/s/gift-cards',
	site: 'https://www.kinnotori.com'
};

/**
 * Is the counter open right now?
 *
 * Pure, and takes its clock as an argument rather than reading one — that is what lets
 * the `modes` gate assert the closed state and the open state from the same build with no
 * mocking, and what keeps the prerendered HTML honest: the server has no idea what time
 * it is in Atlanta, so this only ever runs in the browser, after hydration.
 *
 * @param {Date} now
 * @returns {{ open: boolean, kitchen: boolean, today: typeof hours[number] }}
 */
export function counterState(now) {
	const today = hours[(now.getDay() + 6) % 7 === 6 ? 6 : now.getDay() === 0 ? 6 : now.getDay() - 1];
	const minutes = now.getHours() * 60 + now.getMinutes();
	const at = (/** @type {string} */ hhmm) => {
		const [h, m] = hhmm.split(':').map(Number);
		return h * 60 + m;
	};
	const open = minutes >= at(today.open) && minutes < at(today.close);
	// The 30-minute rule, applied rather than printed. Their sentence becomes a state.
	const kitchen = open && minutes < at(today.close) - 30;
	return { open, kitchen, today };
}
