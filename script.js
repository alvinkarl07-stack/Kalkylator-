let uttyck = " ";
let summaruta;

function init(){
    let summaruta=document.getElementById("summaruta");
    document.querySelector(".buttons").addEventListener("click" , function(e){
        if (e.target.tagName === "button"){
            handleAction (e.target.textcontent.trim());
        };
    });
    
    document.addEventListener('keydown' , function(e){
          
          }
          if (event.key === 'Enter'){
            sum();
          }
          
}); }
function handleAction(){
    append.summaruta
}

function klick(){
    summaruta=""
}
function kalk (){
    let resultat=math.evaluate(summaruta.value);
    resultat =summaruta.value;

};

window.onload = init;