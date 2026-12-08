
document.addEventListener("DOMContentLoaded", () => {

    const intro = document.getElementById("intro");
    const website = document.getElementById("website");

    // Show the intro first
    setTimeout(() => {
        intro.classList.add("hide");
        website.classList.add("show");
    }, 2800);

    // Remove intro from the page after animation
    setTimeout(() => {
        intro.style.display = "none";
    }, 3700);

});
