let currentImage = 0;

let images = document.querySelectorAll(".image");

function showImage() {

    images.forEach((img, index) => {

        if (index === currentImage) {
            img.style.border = "4px solid blue";
        } else {
            img.style.border = "none";
        }

    });

    images[currentImage].scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function nextImage() {

    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    showImage();
}

function previousImage() {

    currentImage--;

    if (currentImage < 0) {
        currentImage = images.length - 1;
    }

    showImage();
}
let lightbox = document.getElementById("lightbox");
let lightboxImg = document.getElementById("lightbox-img");
let closeBtn = document.getElementById("close");

// Open Lightbox
images.forEach((card) => {

    let img = card.querySelector("img");

    img.addEventListener("click", function() {

        lightbox.style.display = "flex";

        lightboxImg.src = this.src;

    });

});

// Close Lightbox
closeBtn.addEventListener("click", function() {

    lightbox.style.display = "none";

});
function filterImages(category) {

    let cards = document.querySelectorAll(".gallery .image");

    cards.forEach(function(card) {

        let type = card.getAttribute("data-category");

        if (category === "all" || type === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}