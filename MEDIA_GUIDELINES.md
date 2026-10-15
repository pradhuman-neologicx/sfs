# Media Asset Format Guidelines for Website Optimization

Please follow these guidelines when providing media assets to ensure optimal website performance and fast loading times.

## 1. Animated Graphics / Demonstrations
> ⚠️ **Do NOT use `.gif` files!** GIFs have terrible compression, limited colors, and huge file sizes (often 10MB–30MB), which severely slows down the site.

* **Primary Request:** **`MP4`** (H.264 codec) or **`WebM`** video loops (silent, 1080p max).
  * *Why:* WebM / MP4 videos are **80% to 95% smaller** than equivalent GIFs and run smoothly at 60fps.
  * *Target File Size:* Under **1 MB – 3 MB**.
* **Alternative (for simple UI animations):** **Lottie JSON** or **Rive** format.
  * *Why:* Scalable vector animations that are usually **only 20 KB – 100 KB**.
* **If it MUST be an image file:** **Animated WebP** or **Animated AVIF**.

## 2. Logos & Icons
* **Primary Format:** **`SVG`** (Scalable Vector Graphics)
  * *Why:* Vector files look perfectly sharp on high-DPI / Retina screens, scale to any size, and are extremely lightweight (usually **5 KB – 20 KB**).
  * *Client instruction:* Export SVGs with fonts converted to outlines / paths.

## 3. Hero & Banner Photos
* **Preferred Next-Gen Formats:** **`AVIF`** or **`WebP`**
* **Acceptable High-Quality Source Formats:** **`JPEG`** / **`JPG`** (compressed at 80–85% quality) or **`PNG`**.
* **Dimensions & Max Resolutions:**
  * **Hero / Full-Width Banners:** Max width **1920px** (or 2560px for 4K).
  * **Content / Card Images:** Max width **800px – 1000px**.
  * **Avatars / Thumbnails:** Max width **300px – 400px**.
* **Target File Size:**
  * Hero Images: Under **150 KB – 300 KB** (never multi-megabyte files straight from cameras/Photoshop).
  * Standard Images: Under **50 KB – 100 KB**.

## 4. Images with Transparent Backgrounds
* **Primary Format:** **`AVIF`** or **`WebP`** (with alpha channel)
* **Secondary Format:** Optimized **`PNG-24`** (compressed using PNGQuant or TinyPNG).
* *Why:* AVIF and WebP support transparent backgrounds with up to **50-70% smaller file sizes** compared to standard transparent PNGs.

---

## 📋 Quick Checklist for Asset Delivery

1. **Animated Graphics:** **`MP4`** or **`WebM`** (No `.gif`).
2. **Logos & Icons:** **`SVG`**.
3. **Hero & Banner Photos:** **`AVIF`**, **`WebP`**, or high-quality **`JPEG`** (Max 1920px width, <300 KB).
4. **Transparent Images:** **`AVIF`**, **`WebP`**, or compressed **`PNG`**.
5. **Standard Content Photos:** **`AVIF`**, **`WebP`**, or **`JPEG`** (Max 1000px width, <100 KB).
