let input=document.querySelector("input")
let result=document.querySelector(".result")

let array=["Mango","banana","Apple","Lichi","Grapes","Guava"]

input.addEventListener('input',function(){
    let searchItems=input.value.toLowerCase();
    result.innerHTML=""
    if(searchItems==="") return;
  
    let filteredItems=array.filter(function(elem){
        return elem.toLowerCase().startsWith(searchItems)
    })
   
    if(filteredItems.length===0){
            let li=document.createElement("li");
      li.textContent="not found"
      result.appendChild(li)
    }
    filteredItems.forEach(function(item){
        let li=document.createElement("li");
      li.textContent=item
      result.appendChild(li)
    })
})

e