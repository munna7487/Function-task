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
