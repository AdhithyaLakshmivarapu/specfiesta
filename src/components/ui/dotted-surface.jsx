import { cn } from "../../lib/utils";
import { useEffect, useRef, useCallback } from "react";
import * as THREE from "three";

export function DottedSurface({ className, children, ...props }) {
    const containerRef = useRef(null);
    const rendererRef = useRef(null);
    const frameRef = useRef(null);

    const init = useCallback(() => {
        const container = containerRef.current;
        if (!container) return;

        // Clean up any previous instance (StrictMode re-mount)
        if (rendererRef.current) {
            cancelAnimationFrame(frameRef.current);
            rendererRef.current.dispose();
            while (container.firstChild) {
                container.removeChild(container.firstChild);
            }
            rendererRef.current = null;
        }

        const width = window.innerWidth;
        const height = window.innerHeight;

        const SEPARATION = 100;
        const AMOUNTX = 60;
        const AMOUNTY = 60;

        // Scene
        const scene = new THREE.Scene();

        // Camera
        const camera = new THREE.PerspectiveCamera(75, width / height, 1, 10000);
        camera.position.set(0, 350, 800);
        camera.lookAt(0, 0, 0);

        // Renderer
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height);
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        // Geometry
        const numParticles = AMOUNTX * AMOUNTY;
        const positions = new Float32Array(numParticles * 3);
        const scales = new Float32Array(numParticles);

        let idx = 0;
        for (let ix = 0; ix < AMOUNTX; ix++) {
            for (let iy = 0; iy < AMOUNTY; iy++) {
                positions[idx * 3] = ix * SEPARATION - (AMOUNTX * SEPARATION) / 2;
                positions[idx * 3 + 1] = 0;
                positions[idx * 3 + 2] = iy * SEPARATION - (AMOUNTY * SEPARATION) / 2;
                scales[idx] = 1;
                idx++;
            }
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute("scale", new THREE.BufferAttribute(scales, 1));

        // Material — simple white/teal dots
        const material = new THREE.PointsMaterial({
            color: 0x14b8a6,
            size: 4,
            transparent: true,
            opacity: 0.6,
            sizeAttenuation: true,
        });

        const particles = new THREE.Points(geometry, material);
        scene.add(particles);

        // Animation
        let count = 0;

        function animate() {
            frameRef.current = requestAnimationFrame(animate);

            const pos = geometry.attributes.position.array;
            const scl = geometry.attributes.scale.array;

            let i = 0;
            for (let ix = 0; ix < AMOUNTX; ix++) {
                for (let iy = 0; iy < AMOUNTY; iy++) {
                    // Wave on Y axis
                    const waveY =
                        Math.sin((ix + count) * 0.3) * 50 +
                        Math.sin((iy + count) * 0.5) * 50;
                    pos[i * 3 + 1] = waveY;

                    // Scale variation based on height
                    scl[i] = (waveY + 100) * 0.015 + 0.5;

                    i++;
                }
            }

            geometry.attributes.position.needsUpdate = true;
            geometry.attributes.scale.needsUpdate = true;

            count += 0.04;
            renderer.render(scene, camera);
        }

        animate();

        // Resize handler
        function onResize() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }

        window.addEventListener("resize", onResize);

        // Return cleanup function
        return () => {
            window.removeEventListener("resize", onResize);
            cancelAnimationFrame(frameRef.current);
            geometry.dispose();
            material.dispose();
            renderer.dispose();
            while (container.firstChild) {
                container.removeChild(container.firstChild);
            }
            rendererRef.current = null;
        };
    }, []);

    useEffect(() => {
        const cleanup = init();
        return cleanup;
    }, [init]);

    return (
        <div
            ref={containerRef}
            className={cn("pointer-events-none fixed inset-0", className)}
            {...props}
        >
            {children}
        </div>
    );
}
