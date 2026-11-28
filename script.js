
// Jinchuan Wu — Artist Portfolio

console.log("Welcome to Jinchuan Wu's portfolio.");




// Artwork Modal Interaction

const modal = document.getElementById("artwork-modal");
const modalImage = document.getElementById("modal-image");
const modalInfo = document.querySelector(".modal-info");
const closeButton = document.getElementById("modal-close");
const prevButton = document.getElementById("modal-prev");
const nextButton = document.getElementById("modal-next");


let currentArtworkIndex = 0;

const artworkItems = Array.from(
  document.querySelectorAll(".artwork")
);

function showArtwork(index) {
  currentArtworkIndex =
    (index + artworkItems.length) % artworkItems.length;

  const item = artworkItems[currentArtworkIndex];
  const image = item.querySelector("img");
  const info = item.querySelector(".artwork-info");

  modalImage.src = image.src;
  modalImage.alt = image.alt;
  modalInfo.innerHTML = info.innerHTML;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

artworkItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    showArtwork(index);
  });
});

// Close button
closeButton.addEventListener("click", () => {
  modal.classList.remove("active");
  document.body.style.overflow = "";
});

// Click outside the artwork to close
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
});

// Keyboard controls
document.addEventListener("keydown", (event) => {
  if (!modal.classList.contains("active")) return;

  if (event.key === "Escape") {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (event.key === "ArrowLeft") {
    showArtwork(currentArtworkIndex - 1);
  }

  if (event.key === "ArrowRight") {
    showArtwork(currentArtworkIndex + 1);
  }
});


// Previous artwork
prevButton.addEventListener("click", (event) => {
  event.stopPropagation();
  showArtwork(currentArtworkIndex - 1);
});

// Next artwork
nextButton.addEventListener("click", (event) => {
  event.stopPropagation();
  showArtwork(currentArtworkIndex + 1);
});