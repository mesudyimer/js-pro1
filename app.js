 const inputs=[document.querySelector("#DSA"),
document.querySelector("#COA"),
document.querySelector("#WEB"),
document.querySelector("#mp"),
document.querySelector("#fse"),
];
const result=document.querySelector(".result");
const totall=document.querySelector(".tot");
const averageS=document.querySelector(".avg");
const error=document.createElement("p")
const outp=document.createElement("h2")
function handleinput(){
    for(let input of inputs){
if(input.value==""){
   
error.textContent="Fill all cource"
        result.appendChild(error);
         setTimeout(() => {
        error.textContent=""
        result.appendChild(error);
    }, 3000);
    return false;
}

   if(Number(input.value) < 0 || Number(input.value) > 100){
        error.textContent="invalid range of mark"
        result.appendChild(error);
         setTimeout(() => {
        error.textContent=""
        result.appendChild(error);
    }, 3000);
    return false;
    }
    if(Number.isNaN(Number(input.value))){
        
        error.textContent="mark must be number"
        result.appendChild(error);
         setTimeout(() => {
        error.textContent=""
        result.appendChild(error);
    }, 3000);
    return false
    }
}
return true;
}

function total() {
     if( !handleinput()){
    return;
   };
    let sum=0;
    handleinput();
 for(let input of inputs){
    sum += Number(input.value)
 }
 outp.textContent=sum
        result.appendChild(outp);

}
function average(){
     if( !handleinput()){
    return;
   };
    handleinput();
    let sum=0;
    for(let input of inputs){
        sum+=Number(input.value)
    }
let aveg=sum/5
    outp.textContent=aveg
        result.appendChild(outp);
}

totall.addEventListener("click",total);
averageS.addEventListener("click", average);

