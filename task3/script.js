let box=document.querySelector(".box")
let h2=document.querySelector("h2")
let count=0;
let deg=0;
box.addEventListener("dblclick",function(){
    deg=deg+360
    box.style.transform=`rotate(${deg}deg)`
    count++

    h2.innerHTML=count
   

})
