const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");
const savedTheme = localStorage.getItem("hmh-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeIcon.className = "fa-solid fa-sun";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeIcon.className = isDark
        ? "fa-solid fa-sun"
        : "fa-solid fa-moon";
    localStorage.setItem(
        "hmh-theme",
        isDark ? "dark" : "light"
    );
});


// BACK TO TOP
const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        backTop.classList.add("show");
    } else {
        backTop.classList.remove("show");
    }
});

backTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


Animation