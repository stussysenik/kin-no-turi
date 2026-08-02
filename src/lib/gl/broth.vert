#version 300 es

// A fullscreen triangle, drawn from nothing.
//
// There is no vertex buffer and no attribute: `gl_VertexID` for a 3-vertex draw call is
// 0, 1, 2, and the bit tricks below turn those into (0,0), (2,0), (0,2) — a triangle
// twice the size of the viewport, whose clipped interior is exactly the screen. A quad
// would need two triangles, a buffer, and a diagonal seam across which the GPU's
// derivative calculations disagree; this needs none of the four.

precision highp float;

out vec2 vUv;

void main() {
	vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
	vUv = p;
	gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
