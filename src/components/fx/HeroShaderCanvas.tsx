import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Lightweight GLSL atmospheric sky-glow shader for the desktop Home hero.
 * Never blocks rendering; softly blends warm sun shimmer over the sky zone.
 */
export default function HeroShaderCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
    } catch {
      return;
    }

    const width = el.clientWidth || 1280;
    const height = el.clientHeight || 720;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      u_time: { value: 0 },
      u_resolution: { value: new THREE.Vector2(width, height) },
    };

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float u_time;
        uniform vec2 u_resolution;
        varying vec2 vUv;

        void main() {
          vec2 uv = vUv;
          float wave = sin(uv.x * 5.0 + u_time * 0.45) * cos(uv.y * 3.5 - u_time * 0.3);
          float glow = smoothstep(0.95, 0.15, length(uv - vec2(0.75, 0.78)));
          vec3 warmGlow = vec3(0.96, 0.62, 0.04) * glow * (0.14 + 0.04 * wave);
          vec3 skyMist = vec3(0.58, 0.77, 0.99) * smoothstep(0.25, 0.95, uv.y) * (0.08 + 0.03 * wave);
          float alpha = clamp(glow * 0.18 + smoothstep(0.35, 1.0, uv.y) * 0.12, 0.0, 0.28);
          gl_FragColor = vec4(warmGlow + skyMist, alpha);
        }
      `,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let rafId = 0;
    const start = performance.now();

    const animate = () => {
      uniforms.u_time.value = (performance.now() - start) / 1000;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    const onResize = () => {
      if (!el) return;
      const w = el.clientWidth || 1280;
      const h = el.clientHeight || 720;
      renderer.setSize(w, h);
      uniforms.u_resolution.value.set(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === el) {
        el.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-[1] mix-blend-screen opacity-80"
    />
  );
}
