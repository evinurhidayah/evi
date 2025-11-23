# 🚀 Panduan Deploy ke Vercel

## ✅ Persiapan Sudah Selesai

Semua file dan konfigurasi sudah disiapkan! Berikut yang sudah dikonfigurasi:

### ✓ File Konfigurasi

- [x] `vercel.json` - Konfigurasi deployment
- [x] `.gitignore` - Mengabaikan folder yang tidak perlu
- [x] `package.json` - Sudah include @vercel/analytics
- [x] `vite.config.ts` - Optimasi build production

### ✓ SEO & Meta Tags

- [x] Meta description
- [x] Open Graph tags (Facebook, LinkedIn)
- [x] Twitter Card tags
- [x] Favicon support

### ✓ Features

- [x] Vercel Analytics terintegrasi
- [x] CV Preview dengan path `/cv.pdf`
- [x] Social media links di Footer
- [x] Code splitting untuk performance
- [x] Custom 404 page

## 📋 Yang Perlu Dilakukan Sebelum Deploy

### 1. Upload File CV

```bash
# Taruh file CV Anda di folder public dengan nama cv.pdf
# Lokasi: public/cv.pdf
```

### 2. (Optional) Tambahkan Favicon

```bash
# Taruh favicon di: public/favicon.svg atau public/favicon.ico
```

### 3. (Optional) Tambahkan OG Image

```bash
# Untuk preview saat share di social media
# Taruh di: public/og-image.png
# Ukuran recommended: 1200x630px
```

### 4. Update Social Media Links

Edit file `components/Footer.tsx` dan ganti dengan akun real Anda:

```tsx
// Line 8-11, ganti dengan link real:
const socialLinks = [
  { icon: <Mail />, href: "mailto:your-real-email@gmail.com", label: "Email" },
  {
    icon: <Linkedin />,
    href: "https://linkedin.com/in/your-profile",
    label: "LinkedIn",
  },
  {
    icon: <Github />,
    href: "https://github.com/your-username",
    label: "GitHub",
  },
  {
    icon: <Twitter />,
    href: "https://twitter.com/your-handle",
    label: "Twitter",
  },
];
```

## 🌐 Deploy ke Vercel

### Opsi 1: Via Vercel Dashboard (Recommended)

#### Step 1: Push ke Git Repository

```bash
# Initialize git (jika belum)
git init

# Add semua file
git add .

# Commit
git commit -m "Initial deployment"

# Push ke GitHub/GitLab/Bitbucket
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

#### Step 2: Import ke Vercel

1. Login ke [vercel.com](https://vercel.com)
2. Click **"Add New..."** → **"Project"**
3. Import repository Anda
4. Vercel akan auto-detect sebagai Vite project
5. **PENTING**: Set custom domain di Project Settings

#### Step 3: Set Custom Domain

1. Go to **Project Settings** → **Domains**
2. Add domain: `evi` atau `evinur`
3. Vercel akan otomatis generate:
   - `evi.vercel.app` ATAU
   - `evinur.vercel.app`

**Note**: Domain Vercel bersifat first-come-first-served. Jika `evi.vercel.app` sudah diambil orang lain, gunakan `evinur.vercel.app` atau variasi lain seperti:

- `evi-portfolio.vercel.app`
- `evinur-sa.vercel.app`
- `evi-systemanalyst.vercel.app`

#### Step 4: Deploy!

Click **"Deploy"** dan tunggu build selesai (~2-3 menit)

### Opsi 2: Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Saat ditanya project name, ketik: evi atau evinur
# Vercel akan generate domain: evi.vercel.app atau evinur.vercel.app

# Deploy ke production
vercel --prod
```

## 🔧 Environment Variables (Optional)

Jika ada GEMINI_API_KEY atau API keys lain:

1. Di Vercel Dashboard → Project Settings → Environment Variables
2. Add variable:
   - Name: `GEMINI_API_KEY`
   - Value: `your-api-key-here`
   - Environment: Production

## ✅ Post-Deployment Checklist

Setelah deploy berhasil:

- [ ] Test buka website di browser
- [ ] Test CV preview (klik tombol download CV)
- [ ] Test semua social media links
- [ ] Test di mobile device
- [ ] Test sharing di social media (check OG image)
- [ ] Check Vercel Analytics dashboard

## 🎨 Update Domain di Meta Tags

Setelah tau domain final Anda, update `index.html`:

```html
<!-- Ganti URL ini dengan domain final Anda -->
<meta property="og:url" content="https://evi.vercel.app" />
<meta property="og:image" content="https://evi.vercel.app/og-image.png" />
<meta name="twitter:image" content="https://evi.vercel.app/og-image.png" />
```

## 🔄 Update Portfolio

Untuk update portfolio di masa depan:

```bash
# Edit file yang perlu diubah
# Commit changes
git add .
git commit -m "Update portfolio"
git push

# Vercel akan otomatis re-deploy!
```

## 📊 Monitor Analytics

- Visit: `https://vercel.com/[username]/[project]/analytics`
- Atau lihat di dashboard Vercel

## 🆘 Troubleshooting

### Build Failed?

```bash
# Test build lokal dulu
npm run build

# Jika berhasil, commit dan push lagi
```

### Domain sudah diambil?

Gunakan variasi nama:

- `evinur.vercel.app`
- `evi-sa.vercel.app`
- `portfolio-evi.vercel.app`

### CV tidak muncul?

Pastikan file `public/cv.pdf` exists dan sudah di-commit ke Git.

## 📱 Custom Domain (Optional)

Jika punya domain sendiri (e.g., evinur.com):

1. Vercel Dashboard → Domains → Add
2. Masukkan domain Anda
3. Update DNS settings sesuai instruksi Vercel
4. Wait DNS propagation (~24 jam, biasanya lebih cepat)

---

## 🎉 Selamat!

Portfolio Anda siap go live!

**Expected URL**:

- `https://evi.vercel.app` ATAU
- `https://evinur.vercel.app`

(tergantung availability)

Good luck! 🚀
