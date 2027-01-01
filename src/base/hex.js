import * as THREE from 'three'


export function Hex( posX, posY, hexTexture ) {
    //Creates hexagon
    const newHex = new THREE.Mesh(
        new THREE.CylinderGeometry( 5, 5, 10, 6 ),
        new THREE.MeshBasicMaterial( { color: hexTexture } )
        );


    return newHex;
}
