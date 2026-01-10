const sum = (arr, n) => {
  if (n <= 0) return 0;
  return sum(arr, n - 1) + arr[n - 1];
}

const sumLoop = (arr) => {
  let result = 0;
  for (let i = 0; i < arr.length; i++) {
    result += arr[i]
  }
  return result
}

const sumLoopDo = (arr) => {

  let result = 0; let index = 0;

  do {
    result += arr[index]; index++;
  } while(index < arr.length)

  return result;
}

const generateNum = (max,min) => Math.floor(Math.random() * (max - min + 1) + min);

const generateArr = (start, end) => {

  if (end < start) return [];
  const data = generateArr(start, end - 1);
  data.push(end);
  return data;

}

const array = generateArr(generateNum(10,5), generateNum(40,10))


console.log(sumLoopDo(array, 6))
