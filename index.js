const containerEl = document.querySelector(".container");

const btnEl = document.querySelector(".btn");
btnEl.addEventListener("click", () => {
  addNewImages();
});
function addNewImages() {
  const newImgEl = document.createElement("img");
  newImgEl.src = `https://picsum.photos/200/300?random=1${Math.floor(
    Math.random() * 2000
  )}`;
  containerEl.appendChild(newImgEl);
}
