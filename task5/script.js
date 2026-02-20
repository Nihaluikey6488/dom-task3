let button=document.querySelector("button")
let head=document.querySelector("h2")

button.addEventListener("click",function(){
    let n=Math.floor(Math.random()*10)
    if(n>7){

        head.innerText="You Win!"
    }else{
           head.innerText="Try again!"
    }
})