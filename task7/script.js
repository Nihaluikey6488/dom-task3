let input=document.querySelector("input")
let count=0
let span=document.querySelector("span")
let warn=document.querySelector("h3")



input.addEventListener("input",function(e){
count++;
span.innerText=count;
if(count>=100){
    warn.innerHTML="you already reach your limit!!"
    warn.style.color="red"
}
})
