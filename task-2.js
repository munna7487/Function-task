//Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result
function number(num)
{let d;
    if(num%2==0)
    {
      d=num/2;
      return d;
    }
    else
    {
      d=num*2;
      return d;
    }
}
let collect=number(7);
console.log(collect);