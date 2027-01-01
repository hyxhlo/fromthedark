import * as THREE from 'three'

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
const geometry = new THREE.CylinderGeometry( 5, 5, 10, 6 );
const material = new THREE.MeshBasicMaterial( { color: 0xffff00 } );
const hex = new THREE.Mesh( geometry, material );


camera.lookAt( hex.position );

//Adds the hex to the scene
scene.add( hex );

//Render loop
function animate() {
  requestAnimationFrame( animate );

  hex.rotation.x += 0.01;
  hex.rotation.y += 0.01;

  //Render the scene from the camera's perspective
  renderer.render( scene, camera );
}

animate();
