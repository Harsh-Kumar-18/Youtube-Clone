const menuButton = document.querySelectorAll(".menu-button");
const screenOver = document.querySelector(".screen-over");
const themeButton = document.querySelector(".theme-button");
menuButton.forEach(button => {
    button.addEventListener("click",() => {
        document.body.classList.toggle("sidebar-hidden");
    });
});

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

screenOver.addEventListener("click", () => {
    document.body.classList.toggle("sidebar-hidden");
});

if(window.innerWidth >= 768) {
    document.body.classList.remove("sidebar-hidden");
}