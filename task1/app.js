// Q1
// function averageArr(arr){
//     let sum=0;
//     let temp=[]
//     for(let i=0;i<arr.length;i++){
//      sum=sum+arr[i]
//     }
//   let avg=sum/arr.length
//    for(let i=0;i<arr.length;i++){
//      if(arr[i]>avg){
//     temp.push(arr[i])
//      }
//     }
// return temp
// }

// let arr=[1,2,3,4,5]
// console.log(averageArr(arr))


// Q4


// let numbers=[1,2,3,4,5]
// let doubled=arrFun(numbers,function(num){
//   return num*2;
// })
// function arrFun(arr,callback){
//   let result=[]
//   for(let i=0;i<arr.length;i++){
//     result.push(callback(arr[i]))
//   }
//   return result
// }
// console.log(doubled)


// Q10
// function cloneObect(obj){
// let clone={}
// for(let k in obj){
// clone[k]=obj[k]
// }
// clone.name="Virat"
// return clone
// }
// let obj={
//   name:"Nihal",
//   age:24,
//   role:"Admin"

// }
// console.log(cloneObect(obj))

// Q4

// console.log(a)
// var a=10
//  output- undefined
// Expanation:variables are hoisted and initialized with undefined during memory creation phase

// console.log(a)
// let  a=10
// console.log(b)
// const b=10
// Output: cannot access 'a' before initialization
// Explanation: let and const are hoisted but remain uninitialized in the Temporal Dead Zone until their declaration is executed
