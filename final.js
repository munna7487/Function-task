function my( come)
{
    const size=come.length;
    console.log('come-length',size);
}
let yes='munna';
 
my(yes);
yes='timfha cheaks';
console.log('-----------------------');

my(yes);
// pracice-2
function my(come) {
    const size = come.length;
    console.log('come-length', size);
    if (size % 2 == 0) {
        console.log('even -size');
    }
    else {
        console.log('odd -size');
    }

}
let yes = 'munna';

my(yes);
yes = 'timfhaa cheaks';
console.log('-----------------------');

my(yes);
//boolean diyaw amra ata krta pari
function dos(first,second)
{
    if(second)
    {
        let c=first*2;
        console.log(c);
    }
    else
         {
        let c=first*3;
        console.log(c);
    }
}
let f=4;
let l=false;
 
dos(f,l);
f=4;
 l=true;
 dos(f,l);
 //function to array push
 function number(pass)
{

 let c=pass.length
return c;


}
 let t=  number([1,2,3,4,6,7,8]);
console.log(t);
// array sum function
function sumofnumber(sum)
{
    let s=0;
for( const num of sum)
{
    console.log(num);
    s=s+num;
  
}  return s;
}
 let m=   sumofnumber([1,23,77,89,66])
 console.log("sum is",   m);
 //
 function number(even)
{let sum=0;
    let rejerb=[];
for ( const num of even)
{ 
    if(num%2==0)
    {   sum=sum+num;
        console.log(num);
        rejerb.push(num);
    }
}
return sum;
console.log(rejerb)
}
const ok=   number([1,3,4,8,10,44]);
console.log( 'sum===', ok);

