# DevStudio AI v1.0

Rangli Glassmorphism interfeysli kod muharriri va Live Preview prototipi.

## GitHub Pages
GitHub Pages faqat frontendni joylaydi. AI yordamchi uchun alohida Node.js backend kerak.

## Hozir ishlaydigan qismlar
- Telefon va desktop uchun moslashuvchan Glass UI
- HTML/CSS/JavaScript tahriri, lokal saqlash va sandbox preview
- Fayl import qilish
- AI backend URL sozlamasi
- Backendga alohida ulanish kodi (faqat joriy brauzer sessiyasida saqlanadi)

## AI backendni ishga tushirish
1. Node.js 20 yoki undan yangi versiyani o‘rnating.
2. Terminalda npm run backend buyrug‘i bilan serverni ishga tushiring.
3. Hosting xizmatida quyidagi maxfiy environment variable'larni belgilang:
   - OPENAI_API_KEY — OpenAI API kaliti
   - DEVSTUDIO_ACCESS_CODE — o‘zingiz yaratadigan uzun, taxmin qilish qiyin ulanish kodi
   - ALLOWED_ORIGIN — https://saidolimxon999.github.io
   - OPENAI_MODEL — ixtiyoriy; standart: gpt-4.1-mini
4. Hosting serveringiz URL manzilini DevStudio AI > AI sozlamalariga kiriting. Backend endpoint oxiri /api/chat bo‘lsin.
5. Serverda belgilangan DEVSTUDIO_ACCESS_CODE ni AI sozlamalaridagi shaxsiy ulanish kodi maydoniga kiriting.

## Muhim xavfsizlik
- OpenAI API kalitini index.html, src/app.js, APK yoki GitHub repository'ga hech qachon yozmang.
- API kaliti faqat backend hosting muhitidagi secret/environment variable sifatida saqlanadi.
- Backend IP rate-limit va alohida ulanish kodi bilan himoyalangan. Production uchun hosting darajasida ham rate limit, usage limit va monitoring yoqing.
- API ishlatilishi alohida to‘lovga olib kelishi mumkin; limitlarni oldindan belgilang.
- Bu backend hozircha AI javoblarini qaytaradi; AI tomonidan fayllarni bevosita o‘zgartirish keyingi bosqichda qo‘shiladi.

## Mahalliy frontend
npm install so‘ng npm run start buyrug‘ini ishlating.
