const panels = document.querySelectorAll(".panel");
panels.forEach(panel=>{
    panel.addEventListener("click",()=>{
        panels.forEach(p => p.classList.remove("panel-selected"));
        panel.classList.add("panel-selected");
    })
});