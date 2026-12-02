// =========================
// WINDOWS XP PORTFOLIO
// =========================

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loading-screen").style.display = "none";
        document.getElementById("desktop").style.display = "block";

    }, 2500);

});


// =========================
// WINDOW OPENING
// =========================

const icons = document.querySelectorAll(".icon");

icons.forEach(icon => {

    icon.addEventListener("click", () => {

        // Redirect Graphic Design to Canva
        if (icon.dataset.window === "design-window") {

            window.open("https://liborioonline.my.canva.site/", "_blank");

            return;

        }

        const target = document.getElementById(icon.dataset.window);

        if (target) {

            target.classList.remove("hidden");

            bringToFront(target);

        }

    });

});

//Open the explore button function

document.getElementById("explore-btn").addEventListener("click", function () {
    document.getElementById("paint-window").classList.add("hidden");
    document.getElementById("projects-window").classList.remove("hidden");
});

// =========================
// CLOSE BUTTONS
// =========================

document.querySelectorAll(".close-btn").forEach(button=>{

    button.addEventListener("click",(e)=>{

        e.target.closest(".window").classList.add("hidden");

    });

});


// =========================
// Z INDEX
// =========================

let z=50;

function bringToFront(win){

    z++;

    win.style.zIndex=z;

}

document.querySelectorAll(".window").forEach(win=>{

    win.addEventListener("mousedown",()=>{

        bringToFront(win);

    });

});


// =========================
// DRAG WINDOWS
// =========================

document.querySelectorAll(".window").forEach(win=>{

    const bar=win.querySelector(".title-bar");

    let dragging=false;

    let offsetX=0;

    let offsetY=0;

    bar.addEventListener("mousedown",(e)=>{

        dragging=true;

        bringToFront(win);

        offsetX=e.clientX-win.offsetLeft;
        offsetY=e.clientY-win.offsetTop;

    });

    document.addEventListener("mousemove",(e)=>{

        if(!dragging) return;

        win.style.left=(e.clientX-offsetX)+"px";
        win.style.top=(e.clientY-offsetY)+"px";

    });

    document.addEventListener("mouseup",()=>{

        dragging=false;

    });

});
