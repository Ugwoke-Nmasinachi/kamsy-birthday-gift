const images = [
    '/assets/images/IMG_1613.PNG',
    '/assets/images/IMG_7660.JPG',
    '/assets/images/IMG_7669.JPG',
    '/assets/images/IMG_7661.JPG',
    '/assets/images/IMG_7665.JPG',
    '/assets/images/IMG_7662.JPG',
    '/assets/images/IMG_7664.JPG',
    '/assets/images/IMG_7666.JPG',
    '/assets/images/img.jpg',
    '/assets/images/IMG_7671.JPG',
    '/assets/images/IMG_7668.JPG',
    '/assets/images/IMG_7670.JPG',
    '/assets/images/IMG_7663.JPG',
    '/assets/images/IMG_7672.PNG',
    '/assets/images/IMG_7659.JPG',
    '/assets/images/IMG_7667.JPG',
];
let currentIndex = 0;

const carouselImage = document.getElementById("carousel-image");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

function showImage(index) {
  carouselImage.src = images[index];
}

prevBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) currentIndex = images.length - 1;
  showImage(currentIndex);
});

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= images.length) currentIndex = 0;
  showImage(currentIndex);
});
