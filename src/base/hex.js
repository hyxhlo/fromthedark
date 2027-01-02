import * as THREE from 'three'



export function Hex(posX, posY, posZ, hexTexture) {
    //Creates hexagon
    const newHex = new THREE.Mesh(
        new THREE.CylinderGeometry(5, 5, 10, 6),
        new THREE.MeshBasicMaterial({color: hexTexture})
        );
    newHex.position.set(posX, posY, posZ);

    //returns
    return newHex;
}
