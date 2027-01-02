//Main constants
const keysHeld = new Set();

//Game constants
    const base_speed = 10;

//Listens for what key is pressed down
window.addEventListener("keydown", (event) => {
  keysHeld.add(event.code);
})
window.addEventListener("keyup", (event) => {
  keysHeld.delete(event.code);
})


//Overlord of key binds
export function mainControls(camera,delta){

    //Very crude keybinds
    if (keysHeld.has("KeyW")){
        camera.position.z -= base_speed*delta;
    }
    if (keysHeld.has("KeyS")){
        camera.position.z += base_speed*delta;    
    }
    if (keysHeld.has("KeyA")){
        camera.position.x -= base_speed*delta;
    }
    if (keysHeld.has("KeyD")){
        camera.position.x += base_speed*delta;
    }

}
