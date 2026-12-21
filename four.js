const input=document.querySelector("#inp");
const check=document.querySelector(".check");
const result=document.querySelector(".res");
const error=document.createElement('p')
function handleinput(){
    if(input.value==""){
   error.textContent="Input filled can not be empty"
   result.appendChild(error)
   setTimeout(() => {
    result.remove()
   }, 3000);
   return false;
    }
    return true;
}
function checkP() {

    if (!handleinput()) {
        return;
    }

    let value = input.value.toLowerCase().replace(/\s/g, "");

    for (let i = 0; i < value.length / 2; i++) {

        if (value[i] !== value[value.length - 1 - i]) {
            result.textContent = "It is not a palindrome";
            return;
        }
    }

    result.textContent = "It is a palindrome";
}
check.addEventListener("click",checkP)