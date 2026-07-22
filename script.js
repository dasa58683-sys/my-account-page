const profileUpload = document.getElementById("profile-upload");
const profileImage = document.getElementById("profile-image");

profileUpload.addEventListener("change", function () {
    const file = this.files[0];

    if (file) {
        const imageURL = URL.createObjectURL(file);
        profileImage.src = imageURL;
    }
});

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});