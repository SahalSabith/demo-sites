
// Universal script logic for individual distinct designs
document.addEventListener('DOMContentLoaded', () => {
    let isAuthenticated = false;
    const STORAGE_KEY = window.location.pathname.replace(/[^a-zA-Z0-9]/g, '') + "_PICS";
    const gGrid = document.querySelector('.dynamic-gallery');
    
    const seed = document.title.replace(/ /g, '');
    const defImgs = [1,2,3,4,5,6].map(i => `https://picsum.photos/seed/${seed}${i}/800/800`);

    function renderG() {
        if(!gGrid) return;
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defImgs;
        gGrid.innerHTML = '';
        saved.forEach((src, idx) => {
            const wrap = document.createElement('div');
            wrap.className = 'gal-item';
            wrap.innerHTML = `<img src="${src}" alt="Gallery">` + `<div class="gal-overlay">View</div>` +
                (isAuthenticated ? `<button class="del-btn" onclick="delImg(event, ${idx})">Remove</button>` : '');
            wrap.onclick = (e) => {
                if(e.target.tagName==='BUTTON') return;
                const lb = document.getElementById('lightbox'), lbi = document.getElementById('lightbox-img');
                if(lb && lbi) { lbi.src = src; lb.style.display = 'flex'; }
            };
            gGrid.appendChild(wrap);
        });
    }
    renderG();

    const aTrig = document.getElementById('admin-trig'), aPan = document.getElementById('admin-panel');
    if(aTrig) {
        aTrig.onclick = () => {
            if(!isAuthenticated) {
                if(prompt("Admin Password (admin123):") === "admin123") {
                    isAuthenticated = true;
                    if(aPan) aPan.style.display = 'block';
                    aTrig.style.opacity = "1";
                    aTrig.style.color = "red";
                    renderG();
                } else alert("Denied");
            } else {
                isAuthenticated = false;
                if(aPan) aPan.style.display = 'none';
                aTrig.style.color = "";
                renderG();
            }
        };
    }

    const upBtn = document.getElementById('up-btn'), fileIn = document.getElementById('file-in');
    if(upBtn && fileIn) {
        upBtn.onclick = () => {
            if(!fileIn.files[0]) return;
            const reader = new FileReader();
            reader.onload = (e) => {
                const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defImgs;
                saved.unshift(e.target.result);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
                renderG(); alert("Deployed to live site!");
            };
            reader.readAsDataURL(fileIn.files[0]);
        };
    }

    window.delImg = (e, idx) => {
        e.stopPropagation();
        if(!confirm("Are you sure you want to remove this?")) return;
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defImgs;
        saved.splice(idx, 1);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
        renderG();
    };

    const lbClose = document.getElementById('lb-close');
    if(lbClose) lbClose.onclick = () => document.getElementById('lightbox').style.display='none';
});
