function cart(){
    let items=[];
    return{
     additem(products,quantity=1) {
      const existitem=items.find(p=>p.id===products.id) 
      if(existitem){
       existitem.quantity+=quantity
      } 
      else{
        items.push({...products,quantity})
      }
    },
    removeitem(prodid){
     items=items.filter(p=>p.id!==prodid)
    },
    updatequantity(prodid,newquantity){
        if(newquantity<=0){
            this.removeitem(prodid);
            return;
        }
        let item=items.find(p=>p.id==prodid);
        if(item){
            item.quantity=newquantity;
        }
    },
     total(){
        return items.reduce((sum,value)=>sum+(value.price*value.quantity),0)
     },
     calculatediscount(){
        let result=this.total()
         if(result>10000){
        result-=result*0.05;
        console.log("congrat u got 5% discount ")
     return result;
      }
        
     },
     getItems() {
      return [...items];
    },

}
}
const mycart=cart();
mycart.additem({id: 101, name: "Wireless Mouse", price: 25 })
mycart.additem({id: 102, name: "keyboard", price: 30000 })
mycart.additem({id: 101, name: "Wireless Mouse", price: 25 },2)
mycart.additem({id: 103, name: "monitor", price: 20000 });
mycart.updatequantity(103,2)
mycart.removeitem(101)
console.log(mycart.total());
console.log(mycart.calculatediscount())
console.log(mycart.getItems());
