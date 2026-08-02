import vertSource from './broth.vert?raw';
import fragSource from './broth.frag?raw';

/**
 * The renderer.
 *
 * One WebGL2 context, one program, one draw call of three vertices per frame. There is no
 * scene graph and no matrix stack because there is nothing to transform: the geometry is
 * the screen and everything that moves, moves inside `broth.frag`. That is what "GPU
 * bound" has to mean to be worth claiming — not "uses the GPU", but "the CPU's entire job
 * each frame is to upload a float".
 *
 * Four behaviours are load-bearing and each exists because of a specific failure:
 *
 *   degrade   No WebGL2 → the `<video>` is left playing plainly underneath. No video →
 *             the shader draws its own field. Neither path can show a broken box, which
 *             is the state a hero canvas ends up in on the machine of the one person the
 *             pitch is for.
 *   pause     An `IntersectionObserver` stops the loop when the canvas leaves the
 *             viewport. A full-screen fragment shader running behind three screens of
 *             menu is a laptop fan spinning up while someone reads a price list.
 *   respect   `prefers-reduced-motion` renders exactly one frame and stops for good.
 *             Not "slower" — stopped, with a composed still left on screen.
 *   measure   Frame durations are kept in a ring and the median is published. The `frame`
 *             gate reads that number. A 60fps claim nobody measured is a press release.
 */

const DPR_CAP = 2; // A 3× phone rendering at 3× costs 2.25× the fill rate for no gain.
const RING = 120; // Frames kept for the median. Two seconds at 60Hz.

/**
 * Resolve a CSS custom property to normalised RGB.
 *
 * The 2D context is a parser, not a canvas: assigning any CSS colour string to
 * `fillStyle` and reading it back returns a normalised `#rrggbb`, which handles `rgb()`,
 * `rgb( / )`, hex, and named colours without this file carrying a colour parser. The
 * shader must read the same tokens the page does or the canvas stops belonging to the
 * mode it is sitting in.
 *
 * @param {string} name
 * @returns {[number, number, number]}
 */
function tokenRgb(name) {
	const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
	const probe = document.createElement('canvas').getContext('2d');
	if (!probe) return [0, 0, 0];
	// A fresh 2D context's fillStyle is already opaque black, so an unparseable value
	// leaves black behind rather than the previous token — no seed assignment needed, and
	// no colour literal in this file for the `vocab` gate to catch.
	probe.fillStyle = raw;
	const hex = String(probe.fillStyle);
	return [
		parseInt(hex.slice(1, 3), 16) / 255,
		parseInt(hex.slice(3, 5), 16) / 255,
		parseInt(hex.slice(5, 7), 16) / 255
	];
}

/**
 * @param {WebGL2RenderingContext} gl
 * @param {number} type
 * @param {string} source
 */
function compile(gl, type, source) {
	const sh = gl.createShader(type);
	if (!sh) throw new Error('shader alloc failed');
	gl.shaderSource(sh, source);
	gl.compileShader(sh);
	if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
		// Thrown, never swallowed. A silently-failed shader is a black rectangle that
		// looks like a styling bug and gets debugged for an hour in the wrong file.
		throw new Error(`shader: ${gl.getShaderInfoLog(sh)}`);
	}
	return sh;
}

/**
 * @param {object} opts
 * @param {HTMLCanvasElement} opts.canvas
 * @param {HTMLVideoElement} [opts.video]
 * @returns {{ destroy: () => void, frameMs: () => number, supported: boolean }}
 */
export function mountBroth({ canvas, video }) {
	const gl = canvas.getContext('webgl2', {
		alpha: false,
		antialias: false, // Nothing here has an edge to alias; MSAA would be pure cost.
		depth: false,
		stencil: false,
		powerPreference: 'high-performance',
		preserveDrawingBuffer: false
	});

	if (!gl) {
		canvas.hidden = true;
		return { destroy: () => {}, frameMs: () => 0, supported: false };
	}

	const program = gl.createProgram();
	const vs = compile(gl, gl.VERTEX_SHADER, vertSource);
	const fs = compile(gl, gl.FRAGMENT_SHADER, fragSource);
	gl.attachShader(program, vs);
	gl.attachShader(program, fs);
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
		throw new Error(`link: ${gl.getProgramInfoLog(program)}`);
	}
	gl.deleteShader(vs);
	gl.deleteShader(fs);
	gl.useProgram(program);

	// WebGL2 still requires a bound VAO for a draw call, even one that reads no
	// attributes. An empty one is the whole requirement.
	gl.bindVertexArray(gl.createVertexArray());

	const u = /** @type {Record<string, WebGLUniformLocation | null>} */ ({});
	for (const name of [
		'uTime',
		'uRes',
		'uPointer',
		'uHold',
		'uReveal',
		'uHasTex',
		'uTex',
		'uSumi',
		'uKin',
		'uInk'
	]) {
		u[name] = gl.getUniformLocation(program, name);
	}

	// ---- The video texture, if there is one. ----
	const tex = gl.createTexture();
	gl.bindTexture(gl.TEXTURE_2D, tex);
	// CLAMP + LINEAR and no mipmaps: a video frame is not power-of-two and regenerating
	// mips every frame would cost more than the entire shader.
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
	gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
	gl.uniform1i(u.uTex, 0);

	// ---- Mode-aware palette, re-read when the mode changes. ----
	let palette = { sumi: tokenRgb('--sumi'), kin: tokenRgb('--kin'), ink: tokenRgb('--ink') };
	const repalette = () => {
		palette = { sumi: tokenRgb('--sumi'), kin: tokenRgb('--kin'), ink: tokenRgb('--ink') };
	};
	const themeWatch = new MutationObserver(repalette);
	themeWatch.observe(document.documentElement, { attributeFilter: ['data-theme'] });

	// ---- Pointer. Held in the same aspect-corrected space the shader works in. ----
	let pointer = [0, 0];
	let hold = 0;
	let holdTarget = 0;
	/** @param {PointerEvent} e */
	const onMove = (e) => {
		const b = canvas.getBoundingClientRect();
		pointer = [(e.clientX - b.left - b.width / 2) / b.height, (b.height / 2 - (e.clientY - b.top)) / b.height];
		holdTarget = 1;
	};
	const onLeave = () => {
		holdTarget = 0;
	};
	canvas.addEventListener('pointermove', onMove, { passive: true });
	canvas.addEventListener('pointerleave', onLeave, { passive: true });

	// ---- Sizing. ----
	let w = 0;
	let h = 0;
	const resize = () => {
		const dpr = Math.min(globalThis.devicePixelRatio || 1, DPR_CAP);
		const next = [Math.round(canvas.clientWidth * dpr), Math.round(canvas.clientHeight * dpr)];
		if (next[0] === w && next[1] === h) return false;
		[w, h] = next;
		canvas.width = w;
		canvas.height = h;
		gl.viewport(0, 0, w, h);
		return true;
	};
	const sizeWatch = new ResizeObserver(() => {
		if (resize() && !running) draw(performance.now());
	});
	sizeWatch.observe(canvas);

	// ---- Frame budget, measured. ----
	const ring = new Float32Array(RING);
	let ringAt = 0;
	let ringFull = false;

	const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
	let running = false;
	let raf = 0;
	let began = 0;
	let last = 0;

	/** @param {number} now */
	function draw(now) {
		if (!began) began = now;
		const dt = last ? now - last : 16.6;
		last = now;

		// Ease the hold rather than snapping it, so a pointer entering the canvas starts a
		// ripple instead of stamping one.
		hold += (holdTarget - hold) * Math.min(1, dt / 160);

		resize();

		let hasTex = 0;
		if (video && video.readyState >= 2 && video.videoWidth > 0) {
			gl.activeTexture(gl.TEXTURE0);
			gl.bindTexture(gl.TEXTURE_2D, tex);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
			hasTex = 1;
		}

		const t = (now - began) / 1000;
		gl.uniform1f(u.uTime, still ? 0 : t);
		gl.uniform2f(u.uRes, w, h);
		gl.uniform2f(u.uPointer, pointer[0], pointer[1]);
		gl.uniform1f(u.uHold, hold);
		// 900ms settle, clamped. Multiplying by a raw elapsed time would keep climbing.
		gl.uniform1f(u.uReveal, still ? 1 : Math.min(1, t / 0.9));
		gl.uniform1f(u.uHasTex, hasTex);
		gl.uniform3fv(u.uSumi, palette.sumi);
		gl.uniform3fv(u.uKin, palette.kin);
		gl.uniform3fv(u.uInk, palette.ink);

		gl.drawArrays(gl.TRIANGLES, 0, 3);

		ring[ringAt] = dt;
		ringAt = (ringAt + 1) % RING;
		if (ringAt === 0) ringFull = true;

		if (running) raf = requestAnimationFrame(draw);
	}

	function start() {
		if (running || still) return;
		running = true;
		last = 0;
		raf = requestAnimationFrame(draw);
	}
	function stop() {
		running = false;
		cancelAnimationFrame(raf);
	}

	// Off-screen is stopped, not throttled. rAF already throttles a background tab; it
	// does not throttle a canvas three screens up in a foreground one.
	const seen = new IntersectionObserver(
		([entry]) => (entry.isIntersecting ? start() : stop()),
		{ threshold: 0 }
	);
	seen.observe(canvas);

	resize();
	if (still) draw(performance.now());
	else start();

	return {
		supported: true,
		/**
		 * Median frame duration in milliseconds, or 0 before the ring has filled. Median
		 * rather than mean: one 200ms hitch from a garbage collection would drag a mean
		 * past the budget and report a smooth surface as a failing one.
		 */
		frameMs() {
			const n = ringFull ? RING : ringAt;
			if (n < 30) return 0;
			const sorted = Array.from(ring.slice(0, n)).sort((a, b) => a - b);
			return sorted[Math.floor(n / 2)];
		},
		destroy() {
			stop();
			seen.disconnect();
			sizeWatch.disconnect();
			themeWatch.disconnect();
			canvas.removeEventListener('pointermove', onMove);
			canvas.removeEventListener('pointerleave', onLeave);
			gl.deleteTexture(tex);
			gl.deleteProgram(program);
			// Frees the drawing buffer immediately instead of waiting for the GC to notice
			// a few megabytes of VRAM. Navigating a five-page site would otherwise
			// accumulate one dead context per visit.
			gl.getExtension('WEBGL_lose_context')?.loseContext();
		}
	};
}
