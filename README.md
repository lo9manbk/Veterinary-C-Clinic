# موقع عيادة الرفق البيطرية - نسخة مجلد واحد

هذه نسخة مبسطة من المشروع حيث كل الملفات موجودة داخل نفس المجلد بدون مجلدات فرعية.

## طريقة التشغيل
افتح ملف `index.html` مباشرة في المتصفح.

## أهم الملفات
- `index.html`: الصفحة الرئيسية
- `doctors.html`: صفحة الأطباء
- `services.html`: صفحة الخدمات
- `booking.html`: صفحة الحجوزات
- `about.html`: صفحة من نحن
- `contact.html`: صفحة التواصل
- `style.css`: التنسيق الأساسي
- `responsive.css`: تجاوب الموقع مع الهاتف
- `data.js`: بيانات الأطباء والخدمات
- `main.js`: القائمة المتجاوبة وبعض عناصر الصفحة الرئيسية
- `doctors.js`: عرض وتصفية الأطباء
- `services.js`: عرض الخدمات
- `booking.js`: إدارة الحجوزات وحفظها في localStorage

## مثال الربط داخل الصفحات
```html
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="responsive.css">
<script src="data.js"></script>
<script src="main.js"></script>
```
