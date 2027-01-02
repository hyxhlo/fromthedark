import * as THREE from 'three'

//Game constants
export const hex_size = 3;

export function Hex(posX, posY, posZ, hexTexture) {
    //Creates hexagon
    const newHex = new THREE.Mesh(
        new THREE.CylinderGeometry(hex_size, hex_size, 10, 6),
        new THREE.MeshBasicMaterial({color: hexTexture})
        );
    newHex.position.set(posX, posY, posZ);

    //Returns new Hex
    return newHex;
}
