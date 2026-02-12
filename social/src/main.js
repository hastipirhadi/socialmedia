const box = document.getElementById("box");
const hiddenbox = document.getElementById("hide-box");
const instagram_item = document.getElementById("item-1");
const twitter_item = document.getElementById("item-1");
const youtube_item = document.getElementById("item-1");
const linkdin_item = document.getElementById("item-1");

box.addEventListener("click", () => {
  console.log("click");
  hiddenbox.classList.toggle("show-box");
});
