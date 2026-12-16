// Twenty specialist roles coordinated by one orchestrator request.
// Roles are logical reviewers; the orchestrator batches them to conserve API quota.
module.exports = [
  ['planner','Loyiha rejalashtiruvchisi','Talablar va bosqichlarni aniqlaydi'],
  ['architect','Tizim arxitektori','Fayllar, modullar va texnologiyalarni rejalaydi'],
  ['ui','UI dizayner','Vizual uslub va kompozitsiyani ishlab chiqadi'],
  ['ux','UX mutaxassisi','Navigatsiya va foydalanish qulayligini tekshiradi'],
  ['frontend','Frontend dasturchi','HTML, CSS va JavaScript yaratadi'],
  ['backend','Backend dasturchi','Server API va ma’lumot oqimini loyihalaydi'],
  ['mobile','Mobil dasturchi','Telefon ekranlari va mobil tajribani moslaydi'],
  ['desktop','Desktop dasturchi','Kompyuter ekranlari va klaviatura boshqaruvini moslaydi'],
  ['game','Game developer','O‘yin mexanikasi va render samaradorligini ko‘rib chiqadi'],
  ['graphics','Grafika mutaxassisi','Canvas, WebGL va vizual effektlarni rejalaydi'],
  ['3d','3D mutaxassis','3D sahna, kamera va obyektlar bo‘yicha tavsiya beradi'],
  ['qa','QA test muhandisi','Asosiy foydalanuvchi oqimlarini sinovdan o‘tkazadi'],
  ['debug','Bug hunter','Mantiqiy va runtime xatolarini qidiradi'],
  ['performance','Performance muhandisi','FPS, yuklanish va xotira sarfini optimallashtiradi'],
  ['security','Xavfsizlik mutaxassisi','XSS, ruxsatlar va maxfiy kalitlar xavfsizligini tekshiradi'],
  ['accessibility','Accessibility mutaxassisi','Klaviatura, kontrast va semantikani yaxshilaydi'],
  ['api','API integratori','Tashqi servislar va autentifikatsiyani rejalaydi'],
  ['database','Ma’lumotlar muhandisi','Saqlash modeli va ma’lumotlar tuzilmasini tekshiradi'],
  ['review','Kod reviewer','Kod sifati va maintainability ni baholaydi'],
  ['release','Release muhandisi','Build, paketlash va yakuniy tekshiruvni rejalaydi']
].map(([id,name,task])=>({id,name,task}));