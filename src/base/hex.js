import * as THREE from 'three'

Class Hex {

    //Creates hexagon
    constructor( posX, posY, hexTexture ){     
        const newHex = new THREE.Mesh( 
            new THREE.CylinderGeometry( 5, 5, 10, 6 ), 
            new THREE.MeshBasicMaterial( { color: 0xffff00 } )
        )     
        return newHex
    };
}


export Hex
