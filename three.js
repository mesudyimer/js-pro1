const result=document.querySelector(".resultT")
const input=document.querySelector("#num1")
const button=document.querySelector(".btnT")
const table=document.createElement('h4')

function multable(){
    let resultt;
    let value=Number(input.value)
for(let i=value;i>=value;i++){
    for(let j=1;j<=12;j++){
        console.log(`${value}`+"*"+j+"="+i*j)
       resultt=`${value} * ${j}=${value*j}\n`
        table.textContent+=resultt
result.appendChild(table)
    }
   
  break; 
}


}
button.addEventListener("click",multable)
