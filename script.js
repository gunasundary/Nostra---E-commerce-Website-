console.log("script is working")
document.addEventListener("DOMContentLoaded", function () {

    var button = document.getElementById("close")
    var offerbar = document.querySelector(".offerbar")
    const navnew = document.getElementById("navnew")

    //offerbar
    if(offerbar){
    button.addEventListener("click", function () {
        offerbar.style.display = "none"
    })
}

    // new Arrival navbar
    if (navnew) {
        navnew.addEventListener("click", () => {
            const newArrivalSection = document.querySelector(".newarrivals");
            if (newArrivalSection) {
                newArrivalSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    }


    const menu = document.getElementById("menu");
const sidenav = document.querySelector(".side-navbar");
const closebtn = document.querySelector(".closebtn");

// open sidenav (only if menu exists)
if (menu && sidenav) {
    menu.addEventListener("click", function () {
        sidenav.style.left = "0";
    });
}

// close sidenav (only if .close exists)
if (closebtn) {
    closebtn.addEventListener("click", function () {
        sidenav.style.left = "-50%";
    });
}


    // FILTER FUNCTION
    const summer = document.getElementById("summer")
    const party = document.getElementById("party")
    const beach = document.getElementById("beach")

    const red = document.getElementById("red")
    const blue = document.getElementById("blue")
    const white = document.getElementById("white")
    const green = document.getElementById("green")

    const newA = document.getElementById("newArrival")
    const old = document.getElementById("old")

    const searchInput = document.getElementById("searchInput")
    const products = document.querySelectorAll(".product-card")


    function applyFilter() {
        products.forEach(product => {
            let season = product.dataset.season;
            let color = product.dataset.color;
            let arrival = product.dataset.arrival;
            let name = product.querySelector("h2").textContent.toLowerCase();

            let show = true;

            // Occasion Filter
            if (summer.checked && season !== "summer") show = false;
            if (party.checked && season !== "party") show = false;
            if (beach.checked && season !== "beach") show = false;

            // Color Filter
            if (red.checked && color !== "red") show = false;
            if (blue.checked && color !== "blue") show = false;
            if (white.checked && color !== "white") show = false;
            if (green.checked && color !== "green") show = false;

            // Arrival Filter
            if (newA.checked && arrival !== "new") show = false;
            if (old.checked && arrival !== "old") show = false;

            // Search Filter
            if (!name.includes(searchInput.value.toLowerCase())) show = false;

            product.style.display = show ? "block" : "none";
        });
    }

    // ADD EVENT LISTENERS (NO foreach on checkboxes)
    summer.addEventListener("change", applyFilter)
    party.addEventListener("change", applyFilter)
    beach.addEventListener("change", applyFilter)

    red.addEventListener("change", applyFilter)
    blue.addEventListener("change", applyFilter)
    white.addEventListener("change", applyFilter)
    green.addEventListener("change", applyFilter)

    newA.addEventListener("change", applyFilter)
    old.addEventListener("change", applyFilter)

    searchInput.addEventListener("keyup", applyFilter)


});