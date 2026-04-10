const home=()=>{
    const executive = document.getElementById("executives");
    const main = document.getElementById("main")
    main.style.display="block"
    executive.style.display="none"
    executive.style.transition = "opacity 1s ease";

    
}

const executive =()=>{
    const executive = document.getElementById("executives");
    const main = document.getElementById("main");
    const reg = document.getElementById("reg");
    executive.style.display="block"
    main.style.display="none"
    reg.style.display="none"
}

const join=()=>{
    const reg = document.getElementById("reg");
    const executive = document.getElementById("executives");
    const main = document.getElementById("main");
    reg.style.display="block"
    main.style.display="none"
    executive.style.display="none"
}

const event = document.getElementById("event").addEventListener("click", function(){
    const executive = document.getElementById("executives");
    const main = document.getElementById("main")
    main.style.display="block"
    executive.style.display="none"
    
})
const menu=()=>{
    const menu = document.getElementById("menu")
    if(menu.style.display === "block"){
        menu.style.display = "none"
    }
    else{
        menu.style.display = "block"
    }
    
}

