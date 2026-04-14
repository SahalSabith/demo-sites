# Prime Motors Workshop - Demo Website

This is a professional, production-ready portfolio demo for a local business (workshop).

## Features:
- **Responsive Design**: Mobile-first approach.
- **Modern UI**: Smooth animations, premium typography, and clean color schemes.
- **Image Gallery**: Built-in Lightbox functionality.
- **Admin Image Management**: Hardcoded password (`admin123`) grants access to an admin panel where you can add/remove gallery images.
  - Image data is currently saved persistently in the browser's `localStorage` as Base64/URLs for seamless demoing.
  - Includes commented-out code in `script.js` ready for a Cloudinary backend-less integration.

## Usage Guide
1. **View the site:** Just double click `index.html` in your web browser. No server required.
2. **Access Admin Panel:** Scroll to the footer, click on the faint "🔏 Admin" lock icon, and enter the password (`admin123`).
3. **Upload an Image:** In the admin panel, select an image and upload. The gallery will update dynamically.

## Developer Customization:
If you want to attach Cloudinary for real cloud storage, edit `script.js` line ~83:
1. Provide your `CLOUD_NAME` and `UPLOAD_PRESET` (ensure it's an unsigned preset).
2. Uncomment the `fetch` API block.

---
Built with HTML5, CSS3 (Vanilla), and ES6 JavaScript. No frameworks, ultra-fast.
