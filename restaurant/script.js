// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const nav = document.querySelector('nav');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    hamburger.classList.toggle('toggle');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('nav-active')) {
            navLinks.classList.remove('nav-active');
            hamburger.classList.remove('toggle');
        }
    });
});

// Sticky Navigation
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) nav.classList.add('sticky');
    else nav.classList.remove('sticky');
});

// Scroll Reveal Animation (Intersection Observer is more performant)
const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);
document.querySelectorAll('.reveal').forEach(reveal => observer.observe(reveal));

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeLightbox = document.querySelector('.lightbox-close');

function attachLightboxEvents() {
    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.addEventListener('click', (e) => {
            lightbox.classList.add('active');
            lightboxImg.src = e.target.src;
        });
    });
}

closeLightbox.addEventListener('click', () => lightbox.classList.remove('active'));
lightbox.addEventListener('click', (e) => {
    if (e.target !== lightboxImg) lightbox.classList.remove('active');
});

// Admin / Image Upload Feature
const adminLock = document.getElementById('admin-lock');
const adminPanel = document.getElementById('admin-panel');
const imageUpload = document.getElementById('image-upload');
const uploadBtn = document.getElementById('upload-btn');
const galleryGrid = document.querySelector('.gallery-grid');
let isAuthenticated = false;

// Config
const STORAGE_KEY = 'restaurant_DEMO_IMAGES';
// Standard dynamic seed for the demo defaults
const defaultImages = [
    'https://picsum.photos/seed/restaurant1/800/800',
    'https://picsum.photos/seed/restaurant2/800/800',
    'https://picsum.photos/seed/restaurant3/800/800',
    'https://picsum.photos/seed/restaurant4/800/800',
    'https://picsum.photos/seed/restaurant5/800/800',
    'https://picsum.photos/seed/restaurant6/800/800'
];

function loadImages() {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const imagesToRender = saved && saved.length > 0 ? saved : defaultImages;
    
    galleryGrid.innerHTML = '';
    imagesToRender.forEach((src, index) => {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        div.innerHTML = `<img src="${src}" alt="Gallery Image" loading="lazy">
            ${isAuthenticated ? `<button class="delete-btn" onclick="deleteImage(${index})">Remove</button>` : ''}`;
        galleryGrid.appendChild(div);
    });
    attachLightboxEvents();
}

loadImages();

adminLock.addEventListener('click', () => {
    if (!isAuthenticated) {
        const pwd = prompt("Enter Admin Password (hint: admin123):");
        if (pwd === 'admin123') {
            isAuthenticated = true;
            adminPanel.classList.add('active');
            adminLock.innerHTML = '&#128275; Logout';
            loadImages(); 
        } else if (pwd !== null) {
            alert('Incorrect password.');
        }
    } else {
        isAuthenticated = false;
        adminPanel.classList.remove('active');
        adminLock.innerHTML = '&#128274; Admin';
        loadImages();
    }
});

uploadBtn.addEventListener('click', async () => {
    const file = imageUpload.files[0];
    if (!file) return alert('Please select an image first.');

    // Cloudinary Setup (For Production replacement)
    const CLOUD_NAME = 'your_cloud_name_here'; 
    const UPLOAD_PRESET = 'your_preset_here';
    
    // DEMO LOCAL UPLOAD MODE using ObjectURL
    // If you add your cloudinary details, uncomment the fetch below:
    /*
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', UPLOAD_PRESET);
    uploadBtn.innerText = 'Uploading...';
    try {
        const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
            method: 'POST', body: formData
        });
        const data = await res.json();
        saveImage(data.secure_url);
    } catch(err) {
        alert('Upload failed. Ensure Cloudinary settings are correct.');
    }
    */
    
    // Simulate Upload locally
    const reader = new FileReader();
    reader.onload = function(e) {
        const base64Str = e.target.result;
        saveImage(base64Str);
        uploadBtn.innerText = 'Uploaded!';
        setTimeout(() => uploadBtn.innerText = 'Upload to Gallery', 2000);
        imageUpload.value = '';
    };
    reader.readAsDataURL(file); // Store as base64 so it persists in LocalStorage properly (unlike createObjectURL)
});

function saveImage(url) {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultImages;
    saved.push(url);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    loadImages();
}

window.deleteImage = function(index) {
    if (!confirm('Are you sure you want to remove this image?')) return;
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultImages;
    saved.splice(index, 1);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    loadImages();
}
