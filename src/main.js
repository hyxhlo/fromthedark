import * as THREE from 'three'

//Creates the main scene 
const scene = new Scene()

//creates test hexagon
const geometry = new THREE.CircleGeometry( 5, 32 );
const material = new THREE.MeshBasicMaterial( { color: 0xffff00 } );
const circle = new THREE.Mesh( geometry, material );

//adds the circle to the scene
scene.add( circle )
