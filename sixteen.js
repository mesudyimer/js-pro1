const studid=document.querySelector("#sid")
const studname=document.querySelector("#fname")
const email=document.querySelector("#email")
const phone=document.querySelector("#phone")
const pass1=document.querySelector("#pass1")
const pass2=document.querySelector("#pass2")
const dpartment=document.querySelector("#dpt")
const mark=document.querySelector("#mark")
const button=document.querySelector(".but")
const errormsg=document.querySelector(".error")
const history=document.querySelector("#studhistory")
const search = document.querySelector("#search");
const filter=document.querySelector("#filter")
let information = JSON.parse(
    localStorage.getItem("information") || "[]"
);
function handleinput(){
   let sid = studid.value.trim();
    let sname=studname.value;
    let semail=email.value;
    let sphone=phone.value;
    let p1=pass1.value;
    let p2=pass2.value;
    let dpt=dpartment.value;
    let smark=Number(mark.value);

    if( !sid || !sname || !semail || !sphone ||
    !p1 || !p2 || !dpt || smark===""){
     errormsg.textContent="fild can not be empty"
     setTimeout(() => {
        errormsg.textContent=""
     }, 3000);
     return false;
     
    }
    if(!/^\d{6}$/.test(sid)){
        errormsg.textContent="invalid student Id"
        setTimeout(() => {
        errormsg.textContent=""
     }, 3000);
        return false;
    }
    if(!/^\d{10}$/.test(sphone)){
       errormsg.textContent="invalid phone number"
        setTimeout(() => {
        errormsg.textContent=""
     }, 3000);
        return false;
    } 
    if(!/^[a-zA-Z\s]+$/.test(sname)){
         errormsg.textContent="Full Namr must contain space and leter only"
        setTimeout(() => {
        errormsg.textContent=""
     }, 3000);
        return false;
    }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(semail)){
         errormsg.textContent="invalid email format"
        setTimeout(() => {
        errormsg.textContent=""
     }, 3000);
        return false;
    }
    if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(p1)){
 errormsg.textContent="make your password strong"
        setTimeout(() => {
        errormsg.textContent=""
     }, 3000);
        return false;
    }
    if(p1!==p2){
      errormsg.textContent="password does not match please re enter your password"
        setTimeout(() => {
        errormsg.textContent=""
     }, 3000);
        return false;  
    }
     if (smark < 0 || smark > 100) {
        errormsg.textContent="Mark must be between 0 and 100";
         setTimeout(() => {
        errormsg.textContent=""
     }, 3000);
        return false;
    }
    const duplicate = information.find(student => student.studid === sid);

    if (duplicate) {
        errormsg.textContent="Student ID already exists";
         setTimeout(() => {
        errormsg.textContent=""
     }, 3000);
        return false;
    }
    addinformation(sid,sname,semail,sphone,dpt,smark);
return true
}
function addinformation(studid,studname,email,phone,department,mark ){
const studinfo={
studid:studid,
studname:studname,
email:email,
phone:phone,
department:department,
mark:mark
}
information.push(studinfo);

    localStorage.setItem("information", JSON.stringify(information));

    console.log(information);
}
function sucess(e) {
    e.preventDefault();

    if (editingStudent !== null) {

        editingStudent.studname = studname.value.trim();
        editingStudent.email = email.value.trim();
        editingStudent.phone = phone.value.trim();
        editingStudent.department = dpartment.value;
        editingStudent.mark = Number(mark.value);

        localStorage.setItem("information", JSON.stringify(information));

        editingStudent = null;

        studid.disabled = false;
        pass1.required = true;
        pass2.required = true;

        button.textContent = "Submit";

        displaystudinfo(information);
        calculateaverage();

        errormsg.textContent = "Student updated successfully";
        setTimeout(() => {
        errormsg.textContent=""
     }, 3000);

    } else {
        handleinput();
    }
}
 function displaystudinfo(information){
   history.innerHTML = "";
   information.forEach(student => {

        const inforow = document.createElement("tr");

        inforow.innerHTML = `
            <td>${student.studid}</td>
            <td>${student.studname}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>${student.department}</td>
            <td>${student.mark}</td>
            <td>
                <button class="delete-but">Delete</button>
                <button class="edit-but">Edit</button>
            </td>
        `;

        history.appendChild(inforow);
        inforow.querySelector(".delete-but").addEventListener("click", () => {

            removestudinfo(student);

        });
        inforow.querySelector(".edit-but").addEventListener("click", () => {

            updatestudinfo(student);

        });

    });    
}
const display = document.querySelector(".display");

display.addEventListener("click", () => {
    displaystudinfo(information);
});
function removestudinfo(removeinfo){
     information = information.filter(student => {

        return student.studid !== removeinfo.studid;

    });

    localStorage.setItem("information", JSON.stringify(information));

    displaystudinfo(information);

    calculateaverage();
}

let editingStudent = null;
function updatestudinfo(student) {
    editingStudent = student;

    studname.value = student.studname;
    email.value = student.email;
    phone.value = student.phone;
    dpartment.value = student.department;
    mark.value = student.mark;

    studid.value = student.studid;
    studid.disabled = true;

    pass1.required = false;
    pass2.required = false;

    button.textContent = "Update Student";
}
search.addEventListener("input", () => {

    const searchvalue = search.value.toLowerCase();

    const result = information.filter(student => {

        return (
            student.studid.includes(searchvalue) ||
            student.studname.toLowerCase().includes(searchvalue)
        );

    });

    displaystudinfo(result);

});
filter.addEventListener("change", () => {

    const selected = filter.value;

    const result = information.filter(student => {

        return selected === "" || student.department === selected;

    });

    displaystudinfo(result);

});
const stat=document.querySelector(".stat")
function calculateaverage() {

    if (information.length === 0) {
        stat.textContent = "No students registered";
        return;
    }

    const total = information.reduce((sum, student) => {
        return sum + Number(student.mark);
    }, 0);

    const average = total / information.length;

    const highest = information.reduce((max, student) => {
        return Number(student.mark) > Number(max.mark) ? student : max;
    });

    stat.textContent =
        `Average mark: ${average.toFixed(2)} | Highest scoring student: ${highest.studname} (${highest.mark})`;
}
function loadinfo() {

    information = JSON.parse(
        localStorage.getItem("information") || "[]"
    );
    calculateaverage();

}
window.addEventListener("load", loadinfo);

button.addEventListener("click", sucess);
