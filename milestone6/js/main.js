var mobilenav = document.getElementsByClassName("navbtn");
document.getElementById("hamburger").addEventListener("click", () => {
    for (const btns of mobilenav) {
        if (btns.style.display === "flex") {
            btns.style.display = "none";
        } else {
            btns.style.display = "flex";
        }
    }
});