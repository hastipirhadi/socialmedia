const box = document.getElementById("box");
const hiddenbox = document.getElementById("hide-box");
const facebookEl = document.getElementById("Facebook");
const twitterEl = document.getElementById("twitter");
const youtubeEl = document.getElementById("youtube");
const linkdinEl = document.getElementById("linkdin");

box.addEventListener("click", () => {
  console.log("click");
  hiddenbox.classList.toggle("show-box");
});

facebookEl.addEventListener("click", () => {
  box.innerText = facebookEl.innerText;
  hiddenbox.classList.remove("show-box");
});

twitterEl.addEventListener("click", () => {
  box.innerText = twitterEl.innerText;
  hiddenbox.classList.remove("show-box");
});

youtubeEl.addEventListener("click", () => {
  box.innerText = youtubeEl.innerText;
  hiddenbox.classList.remove("show-box");
});

linkdinEl.addEventListener("click", () => {
  box.innerText = linkdinEl.innerText;
  hiddenbox.classList.remove("show-box");
});