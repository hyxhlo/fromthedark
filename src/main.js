import * as THREE from 'three'
import { Hex } from './base/hex.js'

//Creates the main scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

//Creates the renderer
const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );

//Adds the camera
const camera = new THREE.PerspectiveCamera( 45, window.innerWidth / window.innerHeight, 1, 1000 );

//Sets position
camera.position.set(0, 20, 20);



//Creates test hexagon

const hex = new Hex(0,0,0xffff00);



camera.lookAt( hex.position );

//Adds the hex to the scene
scene.add( hex );

//Render loop
function animate() {
  
    requestAnimationFrame( animate );



  //Render the scene from the camera's perspective
  renderer.render( scene, camera );
}

animate();
