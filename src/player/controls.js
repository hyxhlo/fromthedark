//Set for keys 
const keysHeld = new Set();

//Listens for what key is pressed down
window.addEventListener("keydown", (event) => {
  keysHeld.add(event.code);
})
window.addEventListener("keyup", (event) => {
  keysHeld.delete(event.code);
})



//overlord of key binds
export function mainControls(camera){
    if (keysHeld.has("KeyW")){
        camera.position.z -= 0.2;
    }
    if (keysHeld.has("KeyS")){
        camera.position.z += 0.2;    
    }
    if (keysHeld.has("KeyA")){
        camera.position.x -= 0.2;
    }
    if (keysHeld.has("KeyD")){
        camera.position.x += 0.2;
    }
}
