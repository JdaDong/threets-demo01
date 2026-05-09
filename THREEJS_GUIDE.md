# Three.js 使用指南和API参考

## 🎯 核心概念

### 1. 三大核心组件

#### Scene（场景）
```typescript
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000011); // 设置背景色
scene.fog = new THREE.Fog(0x000000, 10, 20); // 添加雾效果
```

#### Camera（相机）
- **PerspectiveCamera**（透视相机）- 最常用
- **OrthographicCamera**（正交相机）- 用于2D或等距视图

```typescript
const camera = new THREE.PerspectiveCamera(
  75,                           // 视野角度（FOV）
  window.innerWidth / window.innerHeight, // 宽高比
  0.1,                          // 近裁剪面
  1000                          // 远裁剪面
);
```

#### Renderer（渲染器）
```typescript
const renderer = new THREE.WebGLRenderer({
  antialias: true,              // 抗锯齿
  alpha: true,                  // 透明背景
  powerPreference: 'high-performance' // 高性能模式
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio); // 设备像素比
```

## 📦 几何体（Geometry）

### 基本几何体
```typescript
// 立方体
const boxGeometry = new THREE.BoxGeometry(1, 1, 1);

// 球体
const sphereGeometry = new THREE.SphereGeometry(
  0.8,    // 半径
  32,     // 宽度分段（水平细分）
  32      // 高度分段（垂直细分）
);

// 圆柱体
const cylinderGeometry = new THREE.CylinderGeometry(
  0.5,    // 顶部半径
  0.5,    // 底部半径
  1,      // 高度
  32      // 径向分段
);

// 平面
const planeGeometry = new THREE.PlaneGeometry(5, 5);

// 圆环
const torusGeometry = new THREE.TorusGeometry(
  0.8,    // 半径
  0.2,    // 管道半径
  16,     // 径向分段
  100     //  tubular分段
);
```

### 自定义几何体
```typescript
// 使用BufferGeometry创建自定义几何体
const geometry = new THREE.BufferGeometry();
const vertices = new Float32Array([
  -1.0, -1.0,  1.0,  // v0
   1.0, -1.0,  1.0,  // v1
   1.0,  1.0,  1.0,  // v2
  -1.0,  1.0,  1.0   // v3
]);
geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
```

## 🎨 材质（Material）

### 常用材质类型

#### MeshBasicMaterial
- 基础材质，不受光照影响
```typescript
const basicMaterial = new THREE.MeshBasicMaterial({
  color: 0x00ff00,      // 颜色
  wireframe: false,     // 线框模式
  transparent: true,    // 透明度
  opacity: 0.8          // 不透明度
});
```

#### MeshPhongMaterial
- 高光材质，支持镜面高光
```typescript
const phongMaterial = new THREE.MeshPhongMaterial({
  color: 0x00ff00,
  shininess: 100,       // 光泽度（0-100）
  specular: 0x111111,   // 高光颜色
  emissive: 0x000000    // 自发光颜色
});
```

#### MeshStandardMaterial
- 基于物理的渲染（PBR）材质
```typescript
const standardMaterial = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  metalness: 0.5,       // 金属度（0-1）
  roughness: 0.5,       // 粗糙度（0-1）
  envMap: environmentMap // 环境贴图
});
```

## 💡 光照（Lighting）

### 光源类型

#### 环境光（AmbientLight）
- 均匀照亮所有物体
```typescript
const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
```

#### 点光源（PointLight）
- 从一点向所有方向发射光线
```typescript
const pointLight = new THREE.PointLight(0xffffff, 1, 100);
pointLight.position.set(5, 5, 5);
```

#### 平行光（DirectionalLight）
- 平行光线，类似太阳光
```typescript
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(-5, 5, 5);
```

#### 聚光灯（SpotLight）
- 锥形光线
```typescript
const spotLight = new THREE.SpotLight(0xffffff, 1, 100, Math.PI / 4, 0.5);
spotLight.position.set(0, 5, 0);
spotLight.target.position.set(0, 0, 0);
```

## 🎮 控制器（Controls）

### OrbitControls（轨道控制器）
```typescript
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;          // 启用阻尼效果
controls.dampingFactor = 0.05;          // 阻尼系数
controls.enableZoom = true;             // 启用缩放
controls.enableRotate = true;           // 启用旋转
controls.enablePan = true;              // 启用平移
controls.minDistance = 1;               // 最小缩放距离
controls.maxDistance = 50;              // 最大缩放距离
```

## 🔄 动画和渲染循环

### 基本动画循环
```typescript
function animate() {
  requestAnimationFrame(animate);
  
  // 更新物体
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;
  
  // 更新控制器
  controls.update();
  
  // 渲染场景
  renderer.render(scene, camera);
}

animate();
```

### 使用Clock精确控制时间
```typescript
const clock = new THREE.Clock();

function animate() {
  const delta = clock.getDelta(); // 获取帧间时间差
  
  cube.rotation.x += 1 * delta;   // 每秒1弧度
  cube.rotation.y += 1 * delta;
  
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
```

## 📐 辅助工具

### 坐标轴辅助
```typescript
const axesHelper = new THREE.AxesHelper(3); // 3个单位长度
scene.add(axesHelper);
```

### 网格辅助
```typescript
const gridHelper = new THREE.GridHelper(10, 10, 0x444444, 0x222222);
gridHelper.position.y = -2;
scene.add(gridHelper);
```

### 光源辅助
```typescript
const lightHelper = new THREE.PointLightHelper(pointLight, 0.5);
scene.add(lightHelper);
```

## 🛠️ 性能优化

### 1. 几何体合并
```typescript
// 合并多个几何体减少draw calls
const mergedGeometry = new THREE.BufferGeometry();
THREE.BufferGeometryUtils.mergeBufferGeometries([geom1, geom2, geom3]);
```

### 2. 实例化渲染
```typescript
// 对于大量相同物体使用实例化
const instanceMesh = new THREE.InstancedMesh(geometry, material, count);
```

### 3. LOD（细节层次）
```typescript
const lod = new THREE.LOD();
lod.addLevel(highDetailMesh, 0);    // 近距离高细节
lod.addLevel(mediumDetailMesh, 50);  // 中距离中细节
lod.addLevel(lowDetailMesh, 100);    // 远距离低细节
```

## 🎯 最佳实践

### 1. 资源管理
```typescript
// 及时释放不再使用的资源
function disposeResources() {
  geometry.dispose();
  material.dispose();
  texture.dispose();
}
```

### 2. 内存优化
```typescript
// 重用几何体和材质
const sharedGeometry = new THREE.BoxGeometry(1, 1, 1);
const sharedMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });

const mesh1 = new THREE.Mesh(sharedGeometry, sharedMaterial);
const mesh2 = new THREE.Mesh(sharedGeometry, sharedMaterial);
```

### 3. 错误处理
```typescript
// 检查WebGL支持
if (!WEBGL.isWebGLAvailable()) {
  const warning = WEBGL.getWebGLErrorMessage();
  document.getElementById('container').appendChild(warning);
}
```

## 📚 常用扩展库

### 官方示例库
```typescript
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
```

### 第三方库
- **Stats.js** - 性能监控
- **dat.GUI** / **lil-gui** - 参数控制面板
- **Tween.js** / **GSAP** - 动画库
- **Cannon.js** / **Ammo.js** - 物理引擎

## 🔧 调试技巧

### 1. 场景导出
```typescript
// 导出场景为GLTF
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

const exporter = new GLTFExporter();
exporter.parse(scene, (gltf) => {
  downloadJSON(gltf, 'scene.gltf');
});
```

### 2. 性能分析
```typescript
// 使用Stats.js
const stats = new Stats();
stats.showPanel(0); // 0: FPS, 1: MS, 2: MB
document.body.appendChild(stats.dom);

function animate() {
  stats.begin();
  // 渲染代码
  stats.end();
  requestAnimationFrame(animate);
}
```

## 🚀 进阶功能

### 着色器编程
```typescript
// 自定义着色器材质
const customMaterial = new THREE.ShaderMaterial({
  uniforms: {
    time: { value: 1.0 }
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float time;
    varying vec2 vUv;
    void main() {
      gl_FragColor = vec4(vUv, sin(time) * 0.5 + 0.5, 1.0);
    }
  `
});
```

### 后期处理
```typescript
// 创建后期处理通道
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  1.5,  // 强度
  0.4,  // 半径
  0.85  // 阈值
));
```

---

## 📖 学习资源

### 官方资源
- [Three.js 官方文档](https://threejs.org/docs/)
- [Three.js 示例](https://threejs.org/examples/)
- [Three.js GitHub](https://github.com/mrdoob/three.js/)

### 教程和课程
- [Three.js Journey](https://threejs-journey.com/)
- [Discover Three.js](https://discoverthreejs.com/)
- [MDN WebGL 教程](https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL_API/Tutorial)

### 社区
- [Three.js 论坛](https://discourse.threejs.org/)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/three.js)
- [Reddit r/threejs](https://www.reddit.com/r/threejs/)

---

*最后更新: 2026-05-08*
*本文档基于 Three.js r158*