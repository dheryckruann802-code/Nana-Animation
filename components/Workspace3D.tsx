
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js';
import { Vector3, SceneObject } from '../types';

interface Workspace3DProps {
  cubePos: Vector3;
  onPosChange: (pos: Vector3) => void;
  objects: SceneObject[];
}

const Workspace3D: React.FC<Workspace3DProps> = ({ cubePos, onPosChange, objects }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<THREE.Mesh | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene & Environment
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);

    // Camera
    const camera = new THREE.PerspectiveCamera(50, containerRef.current.clientWidth / containerRef.current.clientHeight, 0.1, 1000);
    camera.position.set(10, 8, 10);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    containerRef.current.appendChild(renderer.domElement);

    // Controls
    const orbit = new OrbitControls(camera, renderer.domElement);
    orbit.enableDamping = true;
    orbit.dampingFactor = 0.05;

    // Gizmo (TransformControls)
    const transform = new TransformControls(camera, renderer.domElement);
    transform.addEventListener('dragging-changed', (event: any) => {
      orbit.enabled = !event.value;
    });
    
    // Add the controls object to the scene. 
    scene.add(transform);

    // Grid & World Helpers (Orange theme for Blender)
    const grid = new THREE.GridHelper(40, 40, 0x4a2a10, 0x1a1a1a);
    scene.add(grid);

    // Lights (Cinematic Setup)
    const ambient = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambient);

    const mainLight = new THREE.DirectionalLight(0xf97316, 1.2); // Orange light
    mainLight.position.set(10, 15, 10);
    mainLight.castShadow = true;
    scene.add(mainLight);

    const rimLight = new THREE.SpotLight(0xffffff, 0.8);
    rimLight.position.set(-10, 5, -10);
    scene.add(rimLight);

    // Cube Mesh
    const geometry = new THREE.BoxGeometry(2, 2, 2);
    const material = new THREE.MeshStandardMaterial({ 
      color: 0xf97316, // Orange
      roughness: 0.2, 
      metalness: 0.8,
    });
    const cube = new THREE.Mesh(geometry, material);
    cube.castShadow = true;
    cube.receiveShadow = true;
    scene.add(cube);
    cubeRef.current = cube;
    
    transform.attach(cube);

    // Render loop
    const animate = () => {
      requestAnimationFrame(animate);
      orbit.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (containerRef.current && renderer.domElement.parentNode) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Sync position from state
  useEffect(() => {
    if (cubeRef.current) {
      cubeRef.current.position.set(cubePos.x, cubePos.y, cubePos.z);
    }
  }, [cubePos]);

  return <div ref={containerRef} className="w-full h-full" />;
};

export default Workspace3D;