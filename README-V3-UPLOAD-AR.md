# KOX V3 — Flat upload package

جميع ملفات التطبيق المصدرية وملفات الإعدادات الأساسية أصبحت في جذر المستودع. لا تنشئ مجلدات `src` أو `public`.

## طريقة الرفع على GitHub من الموبايل
1. فك ضغط `KOX-V3-Flat-Upload.zip`.
2. ارفع ملفات الجذر إلى مستودع `Kox-V2` دفعة واحدة إن أمكن، أو ملفاً وراء ملف. ارفع الملفات المخفية إن ظهرت، خصوصاً `.gitignore` و`.env.example`.
3. ملف GitHub Actions يجب أن يكون في المسار الإلزامي `.github/workflows/deploy.yml`. من GitHub اختر Add file → Create new file، واكتب هذا المسار كاملاً كاسم الملف، ثم انسخ محتوى ملف `deploy.yml` الموجود داخل مجلد `.github/workflows` في الحزمة.
4. من Settings → Pages اختر Source: GitHub Actions.
5. من Actions شغّل `Deploy KOX V3 to GitHub Pages` وانتظر نجاح مرحلتي build وdeploy.

لا ترفع `dist`؛ GitHub Actions ينشئه تلقائياً. يجب أن تبقى `package.json` و`bun.lock` و`index.html` و`vite.config.ts` في جذر المستودع.

ملاحظة: ملفات التطبيق flattened، لكن مسار workflow يبقى استثناءً إلزامياً من GitHub ولا يمكن وضعه في الجذر إذا أردت استخدام Actions.
