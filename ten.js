const input=document.querySelector("#input");
const add=document.querySelector(".add");
const display=document.querySelector(".display");
const button=document.createElement('button')
function handleinput(){
    if(input.value.trim()==""){
        display.textContent="field can not be empty"
        setInterval(() => {
          display.remove();  
        }, 3000);
        return false;
    }
    return true
}
function displaylist(){
if(!handleinput()){
    return
}
let word=input.value.trim();
const li=document.createElement('li');
li.classList.add("li")
li.textContent=word;
const deletebtn=document.createElement('button')
deletebtn.textContent="Delete"
deletebtn.classList.add("Dbut")
deletebtn.addEventListener("click",()=>{
    li.remove()
})
li.appendChild(deletebtn);
display.append(li);
input.value = "";

}
add.addEventListener("click",displaylist)
