import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import Stats from 'stats.js';

// 创建场景、相机和渲染器
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ 
    antialias: true,
    alpha: true
});

// 设置渲染器大小和添加到页面
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000011, 1); // 深蓝色背景
document.body.appendChild(renderer.domElement);

// 添加轨道控制器
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

// 添加性能统计
const stats = new Stats();
stats.showPanel(0); // 0: fps, 1: ms, 2: mb
stats.dom.style.position = 'absolute';
stats.dom.style.left = '0px';
stats.dom.style.top = '0px';
document.body.appendChild(stats.dom);

// 创建立方体几何体和材质
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshPhongMaterial({ 
    color: 0x00ff00,
    shininess: 100,
    specular: 0x111111
});
const cube = new THREE.Mesh(geometry, material);

// 将立方体添加到场景中
scene.add(cube);

// 创建球体几何体和材质
const sphereGeometry = new THREE.SphereGeometry(0.8, 32, 32);
const sphereMaterial = new THREE.MeshPhongMaterial({ 
    color: 0xff0000,
    shininess: 50,
    specular: 0x222222
});
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);

// 设置球体位置（在立方体右侧）
sphere.position.set(2, 0, 0);

// 将球体添加到场景中
scene.add(sphere);


// 添加网格地面
const gridHelper = new THREE.GridHelper(10, 10, 0x444444, 0x222222);
gridHelper.position.y = -2;
scene.add(gridHelper);

// 添加坐标轴辅助
const axesHelper = new THREE.AxesHelper(3);
scene.add(axesHelper);

// 设置相机位置
camera.position.set(5, 5, 5);
camera.lookAt(0, 0, 0);

// 添加环境光
const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
scene.add(ambientLight);

// 添加点光源
const pointLight = new THREE.PointLight(0xffffff, 1, 100);
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

// 添加平行光
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(-5, 5, 5);
scene.add(directionalLight);

// 立方体参数控制
const cubeParams = {
    rotationSpeedX: 0.01,
    rotationSpeedY: 0.01,
    wireframe: false,
    color: '#00ff00',
    resetCamera: () => {
        camera.position.set(5, 5, 5);
        camera.lookAt(0, 0, 0);
        controls.reset();
    }
};

// 动画循环
function animate() {
    requestAnimationFrame(animate);
    
    stats.begin();
    
    // 旋转立方体
    cube.rotation.x += cubeParams.rotationSpeedX;
    cube.rotation.y += cubeParams.rotationSpeedY;
    
    // 更新控制器
    controls.update();
    
    renderer.render(scene, camera);
    
    stats.end();
}

// 窗口大小调整事件
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// 键盘控制
window.addEventListener('keydown', (event) => {
    switch (event.key) {
        case ' ': // 空格键暂停/继续旋转
            cubeParams.rotationSpeedX = cubeParams.rotationSpeedX === 0 ? 0.01 : 0;
            cubeParams.rotationSpeedY = cubeParams.rotationSpeedY === 0 ? 0.01 : 0;
            break;
        case 'r': // R键重置相机
            cubeParams.resetCamera();
            break;
    }
});

// 启动动画
animate();

console.log('Three.js TypeScript demo started! Press SPACE to pause/resume, R to reset camera.');