 const numbers = [12, 45, 7, 89, 23, 56, 10, 34];
 let max=numbers[0];
 let min=numbers[0];
 for(let number of numbers){
 if(number>max){
    max=number;
 }
 if(number<min){
    min=number;
 }
 }
 console.log(max);
 console.log(min)
 let sum=0;
 for(let number of numbers){
    sum+=number;
 }
 console.log(sum);
 let average=sum/numbers.length;
 console.log(average);

function merge(number){
  if(number.length<=1){
        return number;
    }
    const mid=Math.floor(number.length/2);
    const left=merge(number.slice(0,mid));
    const right=merge(number.slice(mid))

    const array=[];
    let i=0;
    let j=0;
    while(i<left.length&&j<right.length){
        if(left[i]<=right[j]){
            array.push(left[i])
            i++
        }
        else{
            array.push(right[j])
            j++;
        }
    }
     return array.concat(left.slice(i)).concat(right.slice(j));

}
   
console.log(merge(numbers))