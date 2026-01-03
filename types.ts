
export interface Vector2 { x: number; y: number; }
export interface Vector3 { x: number; y: number; z: number; }

export enum AppModule {
  BLENDER = 'blender',
  AI = 'ai',
  VECTOR = 'vector',
  ANIMATION = 'animation'
}

export interface BezierPoint {
  anchor: Vector2;
  handleIn: Vector2;
  handleOut: Vector2;
  type: 'smooth' | 'corner';
}

export interface AppearanceLayer {
  id: string;
  type: 'fill' | 'stroke';
  color: string;
  opacity: number;
  width?: number;
  blendMode: string;
}

export enum AppMode {
  ESSENTIALS = 'essentials',
  ADVANCED = 'advanced',
  PREMIUM = 'premium'
}

export interface Modifier {
  id: string;
  type: 'subdivision' | 'mirror' | 'array' | 'solidify';
  enabled: boolean;
  params: Record<string, any>;
}

export interface SceneObject {
  id: string;
  name: string;
  type: 'mesh' | 'light' | 'camera' | 'grease_pencil' | 'vector_shape' | 'ai_generation';
  visible: boolean;
  transform: {
    position: Vector3;
    rotation: Vector3;
    scale: Vector3;
  };
  modifiers: Modifier[];
}

export interface Path {
  id: string;
  points: Vector2[];
  color: string;
  width: number;
}

export interface ColorSwatch {
  id: string;
  name: string;
  hex: string;
}

export interface NodeData {
  id: string;
  type: 'drawing' | 'effect' | 'composite' | 'peg' | 'controller' | 'geometry' | 'shader' | 'pathfinder' | 'diffusion';
  position: Vector2;
  inputs: string[];
  output: string;
  params: Record<string, any>;
}
