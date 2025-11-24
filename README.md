## Coffee Shop - React (Black & White)

Frontend برای مشاهده منو، سبد خرید و پرداخت (لینک قابل تنظیم). ساخته‌شده با React + Vite و تم سیاه و سفید.

### اجرا
```bash
npm install
npm run dev
```
آدرس `http://localhost:5173` را باز کنید.

### متغیر محیطی اختیاری
- `VITE_PAYMENT_URL`: اگر تنظیم شود، دکمه پرداخت به این URL هدایت می‌کند، در غیر این صورت صفحه موفقیت محلی نمایش داده می‌شود.

PowerShell:
```powershell
$env:VITE_PAYMENT_URL="https://example-gateway.test"
npm run dev
```

### ساختار پوشه‌ها
- `src/data/menu.js`: لیست آیتم‌های منو و فرمت قیمت
- `src/context/CartContext.jsx`: مدیریت سبد، محاسبه مجموع‌ها، ذخیره در localStorage
- `src/pages/Menu.jsx`: نمایش منو و افزودن به سبد
- `src/pages/Checkout.jsx`: اطلاعات مشتری، مرور سبد و پرداخت
- `src/pages/Success.jsx` / `src/pages/Cancel.jsx`
- `src/index.css`: استایل‌های تم سیاه و سفید

### نکات
- قیمت‌ها نمونه و به ریال هستند؛ مطابق نیاز خود تغییر دهید.
- برای پرداخت واقعی، این پروژه را به بک‌اند و درگاه پرداخت متصل کنید.
