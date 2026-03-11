function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("show");
  });

  setTimeout(() => {
    toast.classList.remove("show");
    toast.addEventListener(
      "transitionend",
      () => {
        toast.remove();
      },
      { once: true }
    );
  }, 1800);
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  const button = document.getElementById("toggle-theme");
  if (!button) return;
  const isDark = document.body.classList.contains("dark");
  button.textContent = isDark ? "الوضع الفاتح" : "الوضع الداكن";
  showToast(isDark ? "تم تفعيل الوضع الداكن" : "تم التبديل إلى الوضع الفاتح");
}

function copyText(value, label) {
  navigator.clipboard
    .writeText(value)
    .then(() => showToast(`${label} تم نسخ`))
    .catch(() => showToast(`فشل نسخ ${label}`));
}

function init() {
  const themeBtn = document.getElementById("toggle-theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", toggleTheme);
  }

  const phone = document.getElementById("phone");
  if (phone) {
    phone.addEventListener("click", () => copyText(phone.textContent.trim(), "الرقم"));
  }

  const emailLink = document.getElementById("email-link");
  if (emailLink) {
    emailLink.addEventListener("click", () => showToast("فتح تطبيق البريد الإلكتروني"));
  }
}

document.addEventListener("DOMContentLoaded", init);
