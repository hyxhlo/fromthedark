import * as THREE from 'three'

//Game constants
export const hex_radius = 2;
export const hex_height = 5

export function Hex(posX, posY, posZ, hexTexture) {
    //Creates hexagon
    const newHex = new THREE.Mesh(
        new THREE.CylinderGeometry(hex_radius, hex_radius, hex_height, 6),
        new THREE.MeshBasicMaterial({color: hexTexture})
        );
    newHex.position.set(posX, posY, posZ);

    //Returns new Hex
    return newHex;
}
