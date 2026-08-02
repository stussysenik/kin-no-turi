#version 300 es

// The broth.
//
// One fragment shader does the whole centrepiece, and it has two jobs depending on what
// the page could give it. With a video it is a lens: the frame is sampled through a
// warped coordinate so the picture moves like the surface of a bowl someone just set
// down. Without one it is the bowl — the same warp field, rendered directly as colour.
//
// The warp itself is a domain-warped fBm, the Iñigo Quílez construction: noise whose
// *input coordinates* are themselves noise, twice. A single fBm gives clouds. Warping it
// once gives smoke. Warping the warp gives the long stretched filaments that fat makes
// on the surface of a paitan, which is the thing being drawn here and the reason the
// cost of the second pass is worth paying.
//
// Everything is GPU-bound by construction: no per-pixel work crosses back to JavaScript,
// the only per-frame upload is a `float` and a `vec2`, and the video texture is handed to
// the driver as a whole surface rather than read into memory.

precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform float uTime;    // seconds since the loop began
uniform vec2 uRes;      // drawing-buffer size, device pixels
uniform vec2 uPointer;  // pointer in aspect-corrected space; the ripple's origin
uniform float uHold;    // 0..1, how strongly the pointer is being held
uniform float uReveal;  // 0..1 load-in; the surface settles rather than appearing
uniform float uHasTex;  // 1.0 when a video frame is actually available
uniform sampler2D uTex;

uniform vec3 uSumi;     // the page ground — mode-aware, so the canvas belongs to the page
uniform vec3 uKin;      // gold, rationed here as it is everywhere else
uniform vec3 uInk;

// ---------------------------------------------------------------------------
// Value noise. Cheap, and correct for this: gradient noise would cost more per
// octave to remove axis alignment that five octaves of warping already destroys.
// ---------------------------------------------------------------------------

float hash(vec2 p) {
	p = fract(p * vec2(123.34, 456.21));
	p += dot(p, p + 45.32);
	return fract(p.x * p.y);
}

float noise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	// Smoothstep the interpolant, not the value: this is what removes the lattice.
	vec2 u = f * f * (3.0 - 2.0 * f);
	return mix(
		mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
		mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
		u.y
	);
}

float fbm(vec2 p) {
	float v = 0.0;
	float a = 0.5;
	// Rotate as well as scale between octaves, or every octave stacks on the same axes
	// and the result shows a visible grid at grazing values.
	mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
	for (int i = 0; i < 5; i++) {
		v += a * noise(p);
		p = m * p;
		a *= 0.5;
	}
	return v;
}

void main() {
	// Aspect-corrected, centred at the bowl. Dividing both axes by height (never by each
	// axis's own extent) is what keeps a circle circular on a 21:9 monitor.
	vec2 st = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

	float t = uTime * 0.06;

	// Two levels of domain warp.
	vec2 q = vec2(fbm(st * 1.6 + t), fbm(st * 1.6 + vec2(5.2, 1.3) - t));
	vec2 r = vec2(
		fbm(st * 1.6 + 3.0 * q + vec2(1.7, 9.2) + 0.15 * t),
		fbm(st * 1.6 + 3.0 * q + vec2(8.3, 2.8) - 0.12 * t)
	);
	float f = fbm(st * 1.6 + 3.0 * r);

	// The pointer drops a ring. `exp(-d * 3.0)` is the decay; without it the ring reaches
	// the corners and the effect reads as a filter over the page instead of a disturbance
	// at one point on a liquid.
	vec2 toward = st - uPointer;
	float d = length(toward);
	float ring = sin(d * 24.0 - uTime * 1.6) * exp(-d * 3.0);
	vec2 push = normalize(toward + 1e-5) * ring * 0.018 * uHold;

	vec2 warp = (r - 0.5) * 0.055 + push;

	vec3 col;
	if (uHasTex > 0.5) {
		// Clamped, not wrapped: a warp that samples past the edge of a video frame wraps
		// the far side of the picture into shot, which reads as a glitch rather than a
		// ripple. Holding the edge pixel reads as depth.
		col = texture(uTex, clamp(vUv + warp, 0.002, 0.998)).rgb;
	} else {
		// No asset: draw the field itself. This is the honest degrade — the page never
		// shows an empty box, and what it shows is the same motion the video would have.
		col = mix(uSumi, uInk * 0.34, smoothstep(0.12, 0.88, f));
		col = mix(col, uKin * 0.85, smoothstep(0.66, 1.0, f) * 0.5);
	}

	// The film of fat on the crests. This is the only place gold is spent in the canvas.
	float crest = smoothstep(0.58, 0.96, f);
	col += uKin * crest * 0.10;

	// Vignette toward the page ground, so the canvas has no edge to notice.
	float vig = smoothstep(1.30, 0.22, length(st));
	col = mix(uSumi, col, mix(0.42, 1.0, vig));

	// One device-pixel of grain. Removes the banding that any smooth gradient shows on an
	// 8-bit display, and is the difference between "rendered" and "printed".
	col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.018;

	// The load-in settles out of the ground rather than fading in from nothing.
	fragColor = vec4(mix(uSumi, col, uReveal), 1.0);
}
