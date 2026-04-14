
document.addEventListener('DOMContentLoaded', () => {
    let isAuthenticated = false;
    const STORAGE_KEY = window.location.pathname.replace(/[^a-zA-Z0-9]/g, '') + "_VIBE_PICS";
    const gGrid = document.querySelector('.dynamic-gallery');
    
    // Set up unique vibes for gallery default images
    const seeds = {
        'cafe': 'coffee,latte,cafe',
        'restaurant': 'finedining,plating,restaurant',
        'salon': 'haircut,salon,barbershop',
        'gym': 'workout,gym,fitness',
        'boutique': 'fashion,clothing,boutique',
        'dress': 'weddingdress,bridal,gown',
        'bakery': 'pastry,bread,bakery',
        'mechanic': 'mechanic,engine,carrepair',
        'workshop': 'sportscar,tuning,neon'
    };
    
    // Extract folder name from URL structure for seed mapping
    const folder = window.location.pathname.split('/').filter(p=>p).pop() || 'cafe';
    const kw = seeds[folder] || 'business';

    // We use unsplash random with keywords for realistic vibe
    const defImgs = [1,2,3,4,5,6].map(i => `https://source.unsplash.com/random/800x800/?${kw}&sig=${i}`);

    function renderG() {
        if(!gGrid) return;
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defImgs;
        gGrid.innerHTML = '';
        saved.forEach((src, idx) => {
            const wrap = document.createElement('div');
            wrap.className = 'gal-item';
            wrap.setAttribute('data-aos', 'fade-up');
            wrap.setAttribute('data-aos-delay', (idx*100).toString());
            
            wrap.innerHTML = `<img src="${src}" alt="Gallery"><div class="gal-overlay"><span>O</span></div>` +
                (isAuthenticated ? `<button class="del-btn" onclick="delImg(event, ${idx})">Remove</button>` : '');
            
            wrap.onclick = (e) => {
                if(e.target.tagName==='BUTTON') return;
                const lb = document.getElementById('lightbox'), lbi = document.getElementById('lightbox-img');
                if(lb && lbi) { lbi.src = src; lb.classList.add('active'); }
            };
            gGrid.appendChild(wrap);
        });
    }
    
    // Source unsplash is deprecated, fallback to picsum if source fails
    // But since it's demo, picsum is safer
    const safeImgs = [1,2,3,4,5,6].map(i => `https://picsum.photos/seed/${folder}${i}/800/800`);
    const finalImgs = JSON.parse(localStorage.getItem(STORAGE_KEY)) || safeImgs;

    function renderSafe() {
        if(!gGrid) return;
        gGrid.innerHTML = '';
        finalImgs.forEach((src, idx) => {
            const wrap = document.createElement('div');
            wrap.className = 'gal-item';
            wrap.setAttribute('data-aos', 'fade-up');
            wrap.setAttribute('data-aos-delay', (idx*50).toString());
            
            wrap.innerHTML = `<img src="${src}" alt="Gallery"><div class="gal-overlay"><span>View</span></div>` +
                (isAuthenticated ? `<button class="del-btn" onclick="delImg(event, ${idx})">Delete</button>` : '');
            
            wrap.onclick = (e) => {
                if(e.target.tagName==='BUTTON') return;
                const lb = document.getElementById('lightbox'), lbi = document.getElementById('lightbox-img');
                if(lb && lbi) { lbi.src = src; lb.classList.add('show'); }
            };
            gGrid.appendChild(wrap);
        });
    }
    renderSafe();

    const aTrig = document.getElementById('admin-trig'), aPan = document.getElementById('admin-panel');
    if(aTrig) {
        aTrig.onclick = () => {
            if(!isAuthenticated) {
                if(prompt("Admin Password (admin123):") === "admin123") {
                    isAuthenticated = true;
                    if(aPan) aPan.style.display = 'block';
                    aTrig.style.opacity = "1";
                    aTrig.innerText = "Dashboard Open";
                    renderSafe();
                } else alert("Denied");
            } else {
                isAuthenticated = false;
                if(aPan) aPan.style.display = 'none';
                aTrig.innerText = "Admin Portal";
                renderSafe();
            }
        };
    }

    const upBtn = document.getElementById('up-btn'), fileIn = document.getElementById('file-in');
    if(upBtn && fileIn) {
        upBtn.onclick = () => {
            if(!fileIn.files[0]) return;
            const reader = new FileReader();
            reader.onload = (e) => {
                const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || safeImgs;
                saved.unshift(e.target.result);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
                renderSafe(); alert("Image Uploaded");
            };
            reader.readAsDataURL(fileIn.files[0]);
        };
    }

    window.delImg = (e, idx) => {
        e.stopPropagation();
        if(!confirm("Delete image?")) return;
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || safeImgs;
        saved.splice(idx, 1);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
        renderSafe();
    };

    const lb = document.getElementById('lightbox');
    const lbClose = document.getElementById('lb-close');
    if(lbClose && lb) {
        lbClose.onclick = () => lb.classList.remove('show');
        lb.onclick = (e) => { if(e.target === lb) lb.classList.remove('show'); };
    }
});
