const SQUARE_COUNT = 3;
const firstSquare = document.querySelector("#square");
const TIMER_SPEED =100;
const SPEED = 20;

firstSquare.style.left = "225px";
firstSquare.style.top= "175px";

firstSquare.addEventListener("click", ()=>{
    alert("OMG YOU CLICKED ME");
});

let box = document.querySelector ("#box");
for (let i=0; i <SQUARE_COUNT; i++){
    let square = document.createElement("img");
    square.src = "laughing_man.jpg"
    square.alt = "Catch the laughing man"
    square.className = "square";
    square.style.left = "225px";
    square.style.top = "175px";
    box.appendChild(square);
}

Array.from(box.children).forEach(
(element) =>{
        element.addEventListener("mouseover", ()=>{
        element.src = "orochimaru.jpg";
    });
    element.addEventListener("mouseout", ()=>{
        element.src = "laughing_man.jpg";
    });
    let dx = SPEED * (Math.random() *2-1);
    let dy = SPEED*(Math.random()*2-1);
    let x = parseInt(element.style.left);
    let y = parseInt(element.style.top);
    setInterval(() => {
        if (x<= 0|| x>=430) {
            dx *=-1;
        }
        if(y<=0 || y>= 330){
            dy *=-1;
        }
    x = x +dx;
    y= y +dy;
    element.style.left = x +"px";
    element.style.top = y + "px";
    },TIMER_SPEED);

}
);