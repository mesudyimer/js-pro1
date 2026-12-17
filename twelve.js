let firstnumber;
let secondnumber;
let step=0;
let result=0;
let opration;
let numarray=[]
let secondarr=[]
const display=document.querySelector("#input")
function getnumber(num){
    if(step===0||step===1){
        numarray.push(num);
        step=1
        firstnumber=Number(numarray.join(""));
        display.value=firstnumber
    }
    else if(step===2){
  secondarr.push(num)
 secondnumber=Number(numarray.join(""));
 display.value=secondnumber
    }
}
function getop(op){
    step=2
    opration=op
}
function clearresult() {
   firstnumber=null;
   secondarr=[];
   numarray=[];
   secondnumber=null;
   step=0;
   result=0
   display.value=0;
   opration=null
}
function calculate(){
    console.log("DONE")
}