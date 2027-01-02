import * as THREE from 'three'
import { Hex } from './base/hex.js';
import { mainControls } from './player/controls.js'

//Game constants
const hex_size = 5;

//Creates the main scene + Timer
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
const timer = new THREE.Timer();

//Creates the renderer
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);


//Adds the camera
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 1000);

//Sets position
camera.position.set(0, 20, 20);

//Creates test hexagon
const hex1 = Hex(0, 0, 0, 0xff0000);
const hex2 = Hex(hex_size*Math.sqrt(3), 0, 0, 0xff00ff);
const hex3 = Hex(hex_size*Math.sqrt(3)/2, 0, hex_size*6/4, 0x00ff00);




//Adds the hexs to the scene
scene.add(hex1);
scene.add(hex2);
scene.add(hex3);

//Points camera
camera.lookAt(hex1.position);

//Render loop
function animate() {  

    //Animate
    requestAnimationFrame(animate);

    //Timer update
    timer.update();
    const delta = timer.getDelta();

    //Looping functions
    mainControls(camera, delta);
    
    

  //Render the scene from the camera's perspective
  renderer.render(scene, camera);
}

animate();