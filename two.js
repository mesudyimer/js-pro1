const input1=document.querySelector("#num1");
const check1=document.querySelector(".even");
const check2=document.querySelector(".pn");
const check3=document.querySelector(".prime");
const result=document.querySelector(".result")
const outp=document.createElement('h2');
const error=document.createElement('p');
function handleinput(){
    if(input1.value==""){
error.textContent="Field can not be empty"
result.appendChild(error);
 setTimeout(() => {
        error.textContent=""
        result.appendChild(error);
    }, 3000);
    return false;
    }
    if(Number.isNaN(Number(input1.value))){
        
        error.textContent="value must be number"
        result.appendChild(error);
         setTimeout(() => {
        error.textContent=""
        result.appendChild(error);
    }, 3000);
    return false
    }

return true;
}
    
function check01(){
   if( !handleinput()){
    return;
   };
    if(Number(input1.value%2!==0)){
        outp.textContent=`Number ${input1.value} is ODD`;
        result.appendChild(outp);
       return;
    }
    else{
         outp.textContent=`Number ${input1.value} is EVEN`;
        result.appendChild(outp);
       
    }
}
function check02(){
     if( !handleinput()){
    return;
   };
    if(Number(input1.value)>0){
        outp.textContent=`Number ${input1.value} is POSITIVE`;
        result.appendChild(outp);
    }
    else if(Number(input1.value)<0){
        outp.textContent=`Number ${input1.value} is NEGATIVE`;
        result.appendChild(outp);
    }
    else{
        outp.textContent=`Number ${input1.value} is ZERO`;
        result.appendChild(outp);
    }
}
function check03(){
     if( !handleinput()){
    return;
   };
    let value=Number(input1.value);
    if(value<=1){
        outp.textContent=`Number ${input1.value} is not PRIME`;
        result.appendChild(outp);
        return ;    
        }
    for(let i=2; i<value;i++){ 
        if(value%i==0){
            outp.textContent=`Number ${input1.value} is not PRIME`;
        result.appendChild(outp);
        return ;
        }
        }
         outp.textContent=`Number ${input1.value} is PRIME`;
        result.appendChild(outp);
}
check1.addEventListener("click",check01);
check2.addEventListener("click",check02);
check3.addEventListener("click",check03);