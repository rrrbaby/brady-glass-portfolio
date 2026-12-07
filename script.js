document.addEventListener("DOMContentLoaded", function () {
const photo = document.getElementById("photo");
const caption = document.getElementById("caption");

//Store photos and captions in arrays for easy access
const photos = ["family1.JPG", "family2.jpeg", "family3.JPG"];
const captions = ["My family and I at my sister's wedding.", "My St. Bernard, Layla, and I.", 'My best friend and I recording a skit.'];
let i = 0;

//Change photo and caption based on the direction (previous or next) + fade in
function change(direction) {
  i = (i + direction + photos.length) % photos.length;
  photo.src = photos[i];
  photo.classList.remove("fade");
  void photo.offsetWidth;
  photo.classList.add("fade");
  caption.textContent = captions[i];
  caption.classList.remove("fade");
  void caption.offsetWidth; 
  caption.classList.add("fade");
}

document.querySelector("#prev").addEventListener("click", function() {
  change(-1);
});

document.querySelector("#next").addEventListener("click", function() {
  change(1);
});

});
