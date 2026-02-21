const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
75, window.innerWidth/window.innerHeight, 0.1, 2000
);
camera.position.z = 12;

const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

const core = new THREE.Mesh(
    new THREE.SphereGeometry(2, 128, 128),
    new THREE.MeshBasicMaterial({color:0x000000})
);
scene.add(core);


const particleCount = 111111;
const positions = new Float32Array(particleCount * 3);
const velocities = new Float32Array(particleCount);

for(let i=0;i<particleCount;i++){
    let radius = 3 + Math.random()*10;
    let angle = Math.random() * Math.PI * 2;

    positions[i*3] = Math.cos(angle) * radius;
    positions[i*3+1] = (Math.random()-0.5)*0.5;
    positions[i*3+2] = Math.sin(angle) * radius;

    velocities[i] = 0.001 + Math.random()*0.003;
}

const geometry = new THREE.BufferGeometry();
geometry.setAttribute('position', new THREE.BufferAttribute(positions,3));

const material = new THREE.PointsMaterial({
    color:0xffaa33,
    size:0.05,
    transparent:true
});

const particles = new THREE.Points(geometry, material);
scene.add(particles);


const starGeo = new THREE.BufferGeometry();
const starCount = 40000;
const starPos = new Float32Array(starCount * 3);

for(let i=0;i<starCount*3;i++){
    starPos[i] = (Math.random()-0.5)*1000;
}

starGeo.setAttribute('position', new THREE.BufferAttribute(starPos,3));

const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({color:0xffffff,size:0.7})
);
scene.add(stars);


let mouseX=0, mouseY=0;
document.addEventListener('mousemove', e=>{
    mouseX=(e.clientX/window.innerWidth-1)*2;
    mouseY=(e.clientY/window.innerHeight-1)*2;
});

function animate(){
    requestAnimationFrame(animate);

    const pos = geometry.attributes.position.array;

    for(let i=0;i<particleCount;i++){
        let x = pos[i*3];
        let z = pos[i*3+2];

        let angle = Math.atan2(z,x);
        let radius = Math.sqrt(x*x+z*z);

        angle += velocities[i] * 10;

        radius -= 0.01;

        if(radius < 2){
            radius = 8 + Math.random()*8;
        }

        pos[i*3] = Math.cos(angle)*radius;
        pos[i*3+2] = Math.sin(angle)*radius;
    }

    geometry.attributes.position.needsUpdate = true;

    camera.position.x += (mouseX*5-camera.position.x)*0.03;
    camera.position.y += (-mouseY*5-camera.position.y)*0.03;
    camera.lookAt(scene.position);

    renderer.render(scene,camera);
}

animate();

window.addEventListener('resize',()=>{
    camera.aspect=window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth,window.innerHeight);
});