const list = document.getElementById("package"); // نجيب القائمة المنسدلة (موجودة في صفحة من نحن)
const price = document.getElementById("price"); // نجيب الفقرة التي يظهر فيها السعر

if (list) { // ننفذ الكود فقط إذا كانت القائمة موجودة في الصفحة
  list.addEventListener("change", function () { // عندما يغير الزائر اختياره
    if (list.value === "") { // إذا لم يختر باقة
      price.textContent = ""; // نمسح السعر
    } else { // وإذا اختار باقة
      price.textContent = "السعر: " + list.value + " دينار عراقي"; // نعرض سعرها
    } // نهاية الشرط
  }); // نهاية حدث التغيير
} // نهاية التحقق من القائمة

const form = document.getElementById("contact-form"); // نجيب نموذج التواصل (موجود في صفحة تواصل معنا)

if (form) { // ننفذ الكود فقط إذا كان النموذج موجوداً
  form.addEventListener("submit", function (event) { // عند الضغط على زر إرسال
    event.preventDefault(); // نمنع إعادة تحميل الصفحة
    document.getElementById("form-status").textContent = "تم التحقق من البيانات. هذا نموذج تجريبي ولا يرسل الرسالة."; // نعرض رسالة للزائر
    form.reset(); // نفرغ الحقول
  }); // نهاية حدث الإرسال
} // نهاية التحقق من النموذج
