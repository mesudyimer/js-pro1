const students = [
{ id: 1, name: "Abebe", age: 21, mark: 85 },
{ id: 2, name: "Dawit", age: 22, mark: 72 },
{ id: 3, name: "Marta", age: 20, mark: 91 },
{ id: 4, name: "Hana", age: 23, mark: 55 }
];
const input=document.querySelector("#sid");
const displayall=document.querySelector(".all");
const searchbtn=document.querySelector(".searchid");
const score=document.querySelector(".studscore");
const average=document.querySelector(".avg");
const higheststud=document.querySelector(".boss");
const updatestud=document.querySelector(".update");
const deletestud=document.querySelector(".delete");
const Darea=document.querySelector(".tablelist");
const input1=document.querySelector("#upmark")

function handleinput(){
    if(Number(input.value=="")){
    Darea.textContent="please enter the student id"
  setTimeout(() => {
    Darea.remove();
  }, 3000);
  return false
    }
    if(Number(input1.value)>100||Number(input1.value)<0){
        Darea.textContent="mark can not be NEGATIVE or morethan 100"
        setTimeout(() => {
    Darea.remove();
  }, 3000);
  return false
    }
    return true;

}
function displayallstudent(){
    Darea.innerHTML="";
    for(let stud of students){
        Darea.innerHTML+=`
        <tr>
            <td>${stud.id}</td>
            <td>${stud.name}</td>
            <td>${stud.age}</td>
            <td>${stud.mark}</td>
        </tr>
        `
    }
}
function searchbyid(){
    if(!handleinput()){
        return;
    };

   let student= students.find(stud=>stud.id===Number(input.value))
  if(!student){
    Darea.textContent="can not found student"
  }
  
   Darea.innerHTML=`
   <tr>
   <td>${student.id}</td>
   <td>${student.name}</td>
   <td>${student.age}</td>
   <td>${student.mark}</td>
  </tr>
   `
}
function above80(){
    let student=students.filter(stud=>stud.mark>=80)
    Darea.innerHTML=""
    for(let stud of student){
    Darea.innerHTML+=`
    <tr>
    <td>${stud.id}</td>
    <td>${stud.name}</td>
    <td>${stud.age}</td>
    <td>${stud.mark}</td>
    </tr>
    `
}

}
function averagemark(){
    const total=students.reduce((sum,value)=>sum+value.mark ,0)
    const averageM=total/students.length;
    //console.log(averageM)
    let avr=document.createElement('tr')
    avr.innerHTML="<th>average</th>"
    avr.textContent=averageM
    Darea.appendChild(avr)
}
function updatemark(){
if(!handleinput()){
    return;
}
let studid=Number(input.value);
let value=Number(input1.value);
const updated=students.map(stud=>stud.id==studid? {...stud,mark:value}:stud)
//console.log(updated)
Darea.innerHTML=""
  for(stud of updated){
    Darea.innerHTML+=`
    <tr>
    <td>${stud.id}</td>
    <td>${stud.name}</td>
    <td>${stud.age}</td>
    <td>${stud.mark}</td>
    </tr>
    `
  }
}
function deleteS() {
    if(!handleinput()){
        return;
    };
  let sid=Number(input.value) 
 let student= students.filter(stud=>stud.id!==sid) 
  //console.log(student)
  Darea.innerHTML=""
  for(stud of student){
    Darea.innerHTML+=`
    <tr>
    <td>${stud.id}</td>
    <td>${stud.name}</td>
    <td>${stud.age}</td>
    <td>${stud.mark}</td>
    </tr>
    `
  }
}
displayall.addEventListener("click",displayallstudent)
searchbtn.addEventListener("click",searchbyid)
score.addEventListener("click",above80)
average.addEventListener("click",averagemark);
updatestud.addEventListener("click",updatemark);
deletestud.addEventListener("click",deleteS);