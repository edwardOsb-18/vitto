
let b=document.getElementById("mostrar");
let ba=document.getElementById("mostrarArbol");
let arbol=document.getElementById("arbol");

let ba2=document.getElementById("mostrarCora");
let cora=document.getElementById("cora");
let m=document.getElementById("vitto");


// let f=()=>{
// m.classList.toggle("salir");
// // document.body.classList.toggle("black");


// };


// b.addEventListener("click",f);


b.addEventListener("click",(e)=>{


// e.preventDefault;
m.style.filter="opacity(1)";
m.style.position="static"
m.style.display="block";
arbol.style.filter="opacity(0)";
arbol.style.position="fixed"

cora.style.filter="opacity(0)";
cora.style.position="fixed"
})



ba.addEventListener("click",(e)=>{


// e.preventDefault;
arbol.style.filter="opacity(1)";
arbol.style.position="static"
arbol.style.display="block";
m.style.filter="opacity(0)";
m.style.position="fixed"
cora.style.filter="opacity(0)";
cora.style.position="fixed"
})




ba2.addEventListener("click",(e)=>{


// e.preventDefault;
cora.style.filter="opacity(1)";
cora.style.position="static"
cora.style.display="block";
m.style.filter="opacity(0)";
m.style.position="fixed"
arbol.style.filter="opacity(0)";
arbol.style.position="fixed"
})