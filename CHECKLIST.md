# ⚠️ CHECKLIST SEBELUM DEPLOY

## 🔴 WAJIB (CRITICAL)

### 1. Upload CV Anda

- [ ] Tambahkan file CV Anda ke `public/cv.pdf`
- [ ] Pastikan file PDF valid dan bisa dibuka
- [ ] Commit file CV ke Git repository

**Cara:**

```bash
# Copy CV Anda ke folder public
cp /path/to/your/cv.pdf public/cv.pdf

# Commit ke git
git add public/cv.pdf
git commit -m "Add CV file"
```

### 2. Update Social Media Links

- [ ] Buka `components/Footer.tsx`
- [ ] Ganti semua link dummy dengan link asli Anda:
  - Email: `mailto:your-real-email@gmail.com`
  - LinkedIn: `https://linkedin.com/in/your-profile`
  - GitHub: `https://github.com/your-username`
  - Twitter: `https://twitter.com/your-handle`

**Location:** Line 8-11 di `components/Footer.tsx`

### 3. Push ke Git Repository

- [ ] Initialize Git (jika belum):
  ```bash
  git init
  ```
- [ ] Add dan commit semua file:
  ```bash
  git add .
  git commit -m "Initial deployment"
  ```
- [ ] Create repository di GitHub/GitLab/Bitbucket
- [ ] Push ke remote:
  ```bash
  git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
  git branch -M main
  git push -u origin main
  ```

## 🟡 RECOMMENDED (Sangat Disarankan)

### 4. Tambahkan Favicon

- [ ] Buat/download favicon (SVG atau ICO)
- [ ] Save ke `public/favicon.svg` atau `public/favicon.ico`
- [ ] Commit ke Git

**Tips:** Gunakan https://realfavicongenerator.net/ untuk generate favicon

### 5. Tambahkan OG Image (Social Media Preview)

- [ ] Buat image untuk preview di social media
- [ ] Size: 1200x630 pixels (PNG atau JPG)
- [ ] Save ke `public/og-image.png`
- [ ] Commit ke Git

**Tips:** Gunakan Canva atau Figma untuk desain

### 6. Update Meta Tags dengan Domain Final

Setelah deploy dan dapat domain (e.g., `evi.vercel.app`):

- [ ] Buka `index.html`
- [ ] Ganti URL di meta tags (line ~18-24):
  ```html
  <meta property="og:url" content="https://evi.vercel.app" />
  <meta property="og:image" content="https://evi.vercel.app/og-image.png" />
  <meta name="twitter:image" content="https://evi.vercel.app/og-image.png" />
  ```
- [ ] Commit dan push lagi

## 🟢 OPTIONAL (Opsional)

### 7. Custom Domain

Jika punya domain sendiri (e.g., evinur.com):

- [ ] Beli domain di Namecheap/GoDaddy/dll
- [ ] Add ke Vercel Project Settings → Domains
- [ ] Update DNS records sesuai instruksi Vercel

### 8. Environment Variables

Jika menggunakan API keys:

- [ ] Di Vercel Dashboard → Settings → Environment Variables
- [ ] Add `GEMINI_API_KEY` atau API keys lain

### 9. Analytics Setup

- [ ] Vercel Analytics sudah terintegrasi (otomatis aktif)
- [ ] (Optional) Add Google Analytics jika perlu

## ✅ DEPLOY STEPS

Setelah semua checklist di atas selesai:

1. **Login ke Vercel**

   - Visit: https://vercel.com
   - Sign in dengan GitHub/GitLab/Bitbucket

2. **Import Project**

   - Click "Add New..." → "Project"
   - Select repository Anda
   - Click "Import"

3. **Configure Project**

   - Framework Preset: Vite (auto-detected)
   - Project Name: `evi` atau `evinur` (untuk dapat domain evi.vercel.app)
   - Build settings: (leave default)
   - Click "Deploy"

4. **Wait for Build** (~2-3 menit)

5. **Visit Your Site!**
   - https://evi.vercel.app atau
   - https://evinur.vercel.app

## 📋 Post-Deploy Testing

- [ ] Test homepage loading
- [ ] Test navigation (scroll to sections)
- [ ] Test project detail modals
- [ ] Test CV preview (harus bisa buka PDF)
- [ ] Test CV download
- [ ] Test social media links
- [ ] Test responsive di mobile
- [ ] Test sharing di social media (check OG preview)

## 🆘 Quick Fixes

### CV tidak muncul?

```bash
# Pastikan file ada
ls -la public/cv.pdf

# Add dan commit
git add public/cv.pdf
git commit -m "Add CV file"
git push
```

### Domain sudah diambil?

Gunakan nama alternatif saat setup project:

- `evinur`
- `evi-portfolio`
- `evi-sa`
- `portfolio-evi`

### Build failed?

```bash
# Test lokal dulu
npm run build

# Jika error, cek error message dan fix
# Kemudian commit dan push lagi
```

---

**PENTING:** Jangan lupa update file ini setelah selesai checklist! ✅

Last updated: Nov 23, 2025
