let form=document.querySelector("form")
let name=document.querySelector("#name")
let image=document.querySelector("#image")
let container=document.querySelector(".cards")
let data="";
form.addEventListener("submit",function(e){
e.preventDefault();
let imgText=image.value
let nameText=name.value
 data=data+`  <div class="card">
                <img class="imageText" src="${imgText}" alt="">
                <h2 class="nameText">${nameText}</h2>
                <button class="delete-btn">Delete</button>
            </div>`
container.innerHTML=data
form.reset()

    
})  

container.addEventListener("click", function(e){

  if(e.target.classList.contains("delete-btn")){
      e.target.parentElement.remove()
  }

})