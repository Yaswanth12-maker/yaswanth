// Load images from localStorage
function loadGallery() {
  const galleryDiv = document.getElementById('gallery');
  galleryDiv.innerHTML = "";
  const images = JSON.parse(localStorage.getItem('galleryImages') || "[]");
  images.forEach(src => {
    const img = document.createElement('img');
    img.src = src;
    galleryDiv.appendChild(img);
  });
}

// Save uploaded image to localStorage
document.getElementById('uploadForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const fileInput = document.getElementById('imageInput');
  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(evt) {
      const images = JSON.parse(localStorage.getItem('galleryImages') || "[]");
      images.push(evt.target.result);
      localStorage.setItem('galleryImages', JSON.stringify(images));
      loadGallery();
    };
    reader.readAsDataURL(fileInput.files[0]);
    fileInput.value = ""; // Reset input
  }
});

window.onload = loadGallery;