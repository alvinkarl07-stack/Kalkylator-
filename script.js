const math = require("./math");

let uttryck = " ";
let summaruta;

function init(){
    let summaruta=document.getElementById("summaruta");
    document.querySelector(".buttons").addEventListener("click" , function(e){
        if (e.target.tagName === "button"){
            handleAction (e.target.textcontent.trim());
        };
    });
    
    document.addEventListener('keydown' , function(e){
        let k = e.key;
        if ("0123456789.+-^".includes(k) && k.length === 1) {
            handleAction(k);
        } else if (k === "*" || k === "x") {
            handleAction("x");
        } else if (k === "/") {
            e.preventDefault();
            handleAction("÷");
        } else if (k === "Enter" || k === "=") {
            e.preventDefault();
            handleAction("=");
        } else if (k === "Backspace") {
            handleAction("<");
        } else if (k === "Escape" || k === "c" || k === "C") {
            handleAction("C");
        }
    });
}

function handleAction(v){
    if (v==="C"){
        uttryck ="";
    } else if (v==="<"){
        uttryck = uttryck.slice(0 , -1);
    } else if (v==="="){
        kalk();
        return
    } else if (v==="-"){
        uttryck +="-";
    } else{
        uttryck +=v
    }
    summaruta.textContent = uttryck;

}

function kalk (){
    if (uttryck ==="")
        return;
    try {
        let mathuttryck = uttryck.replace(/x/g, "*").replace(/÷/g, "/");
        let resultat= math.evaluate(mathuttryck);
        uttryck=String(math.round(resultat , 5));
    } catch {
        uttryck ="";
        summaruta.textcontent = "ERROR";
        return;
    }
    summaruta.textContent=uttryck;

}

window.onload = init;