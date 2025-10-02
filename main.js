
var allBlades = document.querySelectorAll(".bladeOuter");
var cssVariables = document.querySelector(':root');

allBlades.forEach(blade => {
    
    blade.addEventListener("click", () => {
        if(!blade.classList.contains("open")){
            var openBlade = document.querySelector(".bladeOuter.open");
            openBlade.classList.remove("open");
        }
        
        blade.classList.add("open"); 
        var bladeHex = blade.getAttribute("data-open-theme");
        document.styleSheets
        cssVariables.style.setProperty('--activeBladeTheme', bladeHex);
        
    });

});