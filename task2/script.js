let button=document.querySelector("button")
let main=document.querySelector("main")
let savedTheme=localStorage.getItem("theme")

if(savedTheme=="light"){
    main.classList.add("light")
}

button.addEventListener("click",function(){

  main.classList.toggle("light")
  if(main.classList.contains("light")){
    localStorage.setItem("theme","light")

    
  }
  else{
    localStorage.setItem("theme","dark")
  }
}
)