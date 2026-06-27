/* ==================================================
   إعدادات العناصر (DOM Elements)
   ================================================== */
// نجيب الزر من الـ HTML حتى نكدر نتحكم بيه
const loginBtn = document.getElementById("submit-btn");
// نجيب صورة الأسد حتى نغير خصائصها
const lionImage = document.getElementById("login-logo");
// نجيب العنصر المسؤول عن عرض العداد (التسبيح)
const timerDisplay = document.getElementById("timer");

/* ==================================================
   التعامل مع الأحداث (Event Listeners)
   ================================================== */
// نسمع لدخول الماوس ونشغل دالة التكبير
loginBtn.addEventListener("mouseenter", zoomLionImage);
// نسمع لخروج الماوس ونشغل دالة الترجيع
loginBtn.addEventListener("mouseleave", resetLionImage);
// نسمع لضغطة الزر ونشغل دالة التوجيه
loginBtn.addEventListener("click", (event) => {
  event.preventDefault(); // نوقف الحركة الطبيعية للزر حتى لا يسوي ريفريش للصفحة
  handleLoginRedirect(); // نحول المستخدم للداشبورد
});

/* ==================================================
   الدوال الوظيفية (Functions)
   ================================================== */

// دالة تكبير صورة الأسد
function zoomLionImage() {
  lionImage.style.transform = "scale(2.1)"; // نكبر الصورة بلمسة احترافية
}

// دالة إرجاع الصورة لوضعها الطبيعي
function resetLionImage() {
  lionImage.style.transform = "none"; // نلغي التكبير ونرجعها لأصلها
}

// دالة التوجيه لصفحة الداشبورد
function handleLoginRedirect() {
  window.open("http://127.0.0.1:5500/dashboard.html", "_blank"); // نفتح الرابط بتبويب جديد
}

console.log("تم تحميل ملف JavaScript بنجاح وبكود احترافي!");
