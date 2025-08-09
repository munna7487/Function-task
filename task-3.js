//Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.
function  make_avg(number){
let num=number.length;
console.log( 'size==',num);
let add=0,avg=0;
for(const sum of number)
{
    add=add+sum;
}
avg=add/num;

return avg;
}
let num=[1,4,6,8];
let collect= make_avg(num);
console.log( 'avg==',  collect);