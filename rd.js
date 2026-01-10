/*
  #1 resposta de sum vai ser 0 pra n = 0;

  #2 resposta de sum vai ser 1 pra n = 1 {
    sum(arr, n - 1) === 0 pois #1 retorna 0 pra n = 0;
    o sum vai retornar 0, ou seja n = 1, dai:
    + arr[1 - 1] === 1;
  }

  #3 resposta  de sum é vai ser 3 pra n = 2 {
    sum (arr, 2 - 1) + arr[ 2 - 1];
  }

*/



const sum = function (arr,n) {
  if (n <= 0) return 0;
  return sum(arr, n - 1) + arr[n - 1];
}


const sumLoop = function(arr,n) {

  let res = 0;

  for (let i = 0; i < n; i++) res += arr[i];

  return {
    displayRes: function(){
      //console.log(res);
    },
    reset: function(){ res = 0}
  }
}

const doFucntion = sumLoop([1,2,3,4,5], 3)
doFucntion.displayRes();
doFucntion.reset();
doFucntion.displayRes();

//console.log(sum([1,2,3,4,5], 3))









function randomNum(max,min){
  return Math.floor(Math.random() * (max - min + 1) + min);
}

//console.log(randomNum(10,1))

















function convertToInteger(str) {
 return parseInt(str)
}
//console.log(convertToInteger("55b"));



















function checkEqual(a, b) {
  return (a===b) ? 'Equal' : 'Not Equal'
}
//console.log(checkEqual(1, 2));





















function checkSign(num){
  return num > 1 ? 'positive' : num === 0 ? 'zero' : 'negative';
}
//console.log(checkSign(0));








function coutdown(n){
  if (n <= 0) return [];
  const data = coutdown(n - 1);
  data.push(n);
  return data;
}

//console.log(coutdown(300))





function rangeOfNumbers(start,end) {
  if (end < start) return [];
  const data = rangeOfNumbers(start, end - 1);
  data.push(end);
  return data;
}


const myRandomNumber = Math.floor(Math.random() * (50 - 15 + 1) + 15);


// console.log(rangeOfNumbers(15,myRandomNumber))





/*
((limit) => {
  for (let i = 0; i < limit; i++) {
    console.log(rangeOfNumbers(1,myRandomNumber)); // SUA LÓGICA AQUI
  }
})(10000)




((value) => {
  console.log(value)
})(100)

*/





















/// VAI receber um ARRAY,  E tem que somar um por um
//
//
//
const sumDois = (arr, n) => {

  if (n < 0) return 0;

  return sum(arr, n - 1) + arr[n - 1];

}



const randArr = (n) => {
  if (n <= 0) return [];

  const arr = randArr(n -1);
  arr.push(n);
  return arr;

}


// console.log(randArr(10))
// let result = randArr(10);
// console.log(sumDois(result, result.length));





const rand = (min, max) => {
  return Math.floor(Math.random() * (max - min) +min)
}

// (() => {
//   const interval = setInterval(() => {
//     console.log(rand(50,100))
//   }, 500)

//   return () => {
//     clearInterval(interval)
//   }
// })()


console.log(Date.now())
