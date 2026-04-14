// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {

    // --- NAVIGATION LOGIC ---
    const nav = document.querySelector('.glass-nav');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
            // Parallax Hero Effect
            const heroBg = document.querySelector('.hero-bg');
            if(heroBg) heroBg.style.transform = `translateY(${window.scrollY * 0.4}px)`;
        } else {
            nav.classList.remove('scrolled');
            const heroBg = document.querySelector('.hero-bg');
            if(heroBg) heroBg.style.transform = `translateY(0)`;
        }
    });

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if(navLinks.classList.contains('active')) {
            icon.classList.replace('ph-list', 'ph-x');
        } else {
            icon.classList.replace('ph-x', 'ph-list');
        }
    });
    
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.querySelector('i').classList.replace('ph-x', 'ph-list');
        });
    });

    // --- SCROLL ANIMATIONS (Intersection Observer) ---
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));


    // --- DYNAMIC IMAGE GALLERY & ADMIN ---
    const STORAGE_KEY = 'restaurant_PREMIUM_GALLERY';
    const galleryGrid = document.getElementById('gallery-grid');
    const adminPanel = document.getElementById('admin-panel');
    const btnTrigger = document.getElementById('admin-lock');
    const closeAdmin = document.querySelector('.close-admin');
    const fileInput = document.getElementById('image-upload');
    const uploadBtn = document.getElementById('upload-btn');
    const fileMsg = document.querySelector('.file-msg');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    let isAuthenticated = false;

    // High resolution defaults
    const defaultImages = [
        'https://picsum.photos/seed/finedininggal1/800/1000',
        'https://picsum.photos/seed/finedininggal2/1000/800',
        'https://picsum.photos/seed/finedininggal3/800/800',
        'https://picsum.photos/seed/finedininggal4/800/1200',
        'https://picsum.photos/seed/finedininggal5/1200/800',
        'https://picsum.photos/seed/finedininggal6/800/1000'
    ];

    function renderGallery() {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        const imagesToRender = saved && saved.length > 0 ? saved : defaultImages;
        
        galleryGrid.innerHTML = '';
        imagesToRender.forEach((src, index) => {
            const div = document.createElement('div');
            div.className = 'gallery-item-wrap scroll-reveal up visible'; // Already visible if rerendering
            
            div.innerHTML = `
                <img src="${src}" alt="Gallery item" class="gallery-img" loading="lazy">
                <div class="gallery-overlay">
                    <i class="ph ph-arrows-out-simple" style="color:white; font-size: 1.5rem; margin-bottom: 5px;"></i>
                    <span style="color:white; font-family: var(--heading-font); letter-spacing: 1px;">View Fullscreen</span>
                </div>
                ${isAuthenticated ? `<button class="gallery-delete" onclick="deleteImage(event, ${index})"><i class="ph ph-trash"></i></button>` : ''}
            `;
            
            // Lightbox trigger event
            div.addEventListener('click', (e) => {
                // Ignore click if clicking delete button
                if(e.target.closest('.gallery-delete')) return;
                lightboxImg.src = src;
                lightbox.classList.add('show');
            });
            
            galleryGrid.appendChild(div);
        });
    }

    renderGallery(); // Initial load

    // Lightbox close
    lightboxClose.addEventListener('click', () => lightbox.classList.remove('show'));
    lightbox.addEventListener('click', (e) => {
        if(e.target === lightbox) lightbox.classList.remove('show');
    });

    // Admin authentication
    btnTrigger.addEventListener('click', () => {
        if (!isAuthenticated) {
            const pwd = prompt("Enter Terminal Passcode (hint: admin123):");
            if (pwd === 'admin123') {
                isAuthenticated = true;
                adminPanel.classList.add('active');
                btnTrigger.innerHTML = '<i class="ph ph-lock-open"></i> System Unlocked';
                btnTrigger.style.color = "var(--primary)";
                renderGallery(); // Re-render to show delete icons
            } else if (pwd !== null) {
                alert('Access Denied. Incorrect signature.');
            }
        } else {
            isAuthenticated = false;
            adminPanel.classList.remove('active');
            btnTrigger.innerHTML = '<i class="ph ph-lock-key"></i> System Login';
            btnTrigger.style.color = "";
            renderGallery();
        }
    });

    closeAdmin.addEventListener('click', () => {
        adminPanel.classList.remove('active');
    });

    // File input label changer
    fileInput.addEventListener('change', (e) => {
        if(e.target.files.length > 0) {
            fileMsg.textContent = e.target.files[0].name;
            uploadBtn.innerHTML = "Deploy Image <i class='ph ph-rocket-launch'></i>";
        }
    });

    uploadBtn.addEventListener('click', () => {
        const file = fileInput.files[0];
        if (!file) return alert('Select an asset to deploy.');

        // Convert locally for demo speed 
        const reader = new FileReader();
        reader.onload = function(e) {
            const base64Str = e.target.result;
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultImages;
            saved.unshift(base64Str); // Add to beginning
            localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
            
            uploadBtn.innerHTML = "<i class='ph ph-check-circle'></i> Deployed!";
            fileInput.value = '';
            fileMsg.textContent = "or drag and drop here";
            
            renderGallery();
            
            setTimeout(() => {
                uploadBtn.textContent = "Upload to Showcase";
            }, 2000);
        };
        reader.readAsDataURL(file);
    });

    window.deleteImage = function(e, index) {
        e.stopPropagation(); // Stop event so lightbox doesn't trigger
        if (!confirm('Remove this asset from public showcase?')) return;
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultImages;
        saved.splice(index, 1);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
        renderGallery();
    }
});
