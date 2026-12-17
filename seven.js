const products = [
{ id: 1, name: "Laptop", price: 45000, quantity: 3 },
{ id: 2, name: "Mouse", price: 500, quantity: 10 },
{ id: 3, name: "Keyboard", price: 1200, quantity: 5 },
{ id: 4, name: "Monitor", price: 12000, quantity: 2 }
];
const namep=document.querySelector(".name");
const price=document.querySelector(".price");
const pid=document.querySelector(".prodid");
const total=document.querySelector(".total")
const sortp=document.querySelector(".sort")
const check1=document.querySelector(".some")
const check2=document.querySelector(".every")
function productName(){
    let name=products.map(product=>product.name);

    console.log(name.toString());
}
function fillterproduct(){
    let product=products.filter(pro=>pro.price>1000);
    console.log(product);
}
function findid3(){
    let findp=products.find(p=>p.id===3);
    console.log(findp)
}
function totalvalue(){
    const totalV=products.reduce((sum,value)=>sum+(value.price*value.quantity),0)
    console.log(totalV)
    let sum=0;
    products.forEach(p=>{
        sum+=(p.price*p.quantity)
        
    })
    console.log(sum);
}
function sortbyprice(){
    let value=products.sort((a,b)=>a.price-b.price)
    console.log(JSON.stringify(value));
    console.table(value)
}
function checksome(){
    let value=products.some(p=>p.price>40000)
    console.log(value);
}
function checkevery(){
    let value=products.every(p=>p.price>0)
    console.log(value)
}
namep.addEventListener("click",productName)
price.addEventListener("click",fillterproduct)
pid.addEventListener("click",findid3)
total.addEventListener("click",totalvalue);
sortp.addEventListener("click",sortbyprice);
check1.addEventListener("click",checksome);
check2.addEventListener("click",checkevery)