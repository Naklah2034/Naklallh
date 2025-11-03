function setLanguage(lang) {
  localStorage.setItem("lang", lang);
  window.location.href = "page2.html";
}

// ===== تحميل النصوص عند فتح أي صفحة =====
document.addEventListener("DOMContentLoaded", () => {
  const lang = localStorage.getItem("lang") || "ar";

  const texts = {
    ar: {
      formTitle: "أدخل بياناتك",
      name: "الاسم الكامل",
      phone: "رقم الجوال",
      email: "الإيميل",
      age: "العمر",
      next: "التالي",
      nationalityTitle: "اختر جنسيتك ومدينتك",
      cityLabel: "اختر مدينتك",
      jobTitle: "اختر الوظيفة",
      org: "منظم",
      guard: "قارد",
      expTitle: "خبرتك في التنظيم",
      expPlaceholder: "اكتب خبرتك هنا أو أرفق ملفاتك وصورك",
      save: "حفظ",
      success: "تم حفظ بياناتك بنجاح 🌴",
      wrongPass: "كلمة المرور غير صحيحة!",
      deleteConfirm: "هل أنت متأكد أنك تريد حذف كل البيانات؟",
      noData: "لا توجد بيانات محفوظة",
      allDeleted: "تم حذف جميع البيانات",
    },
    en: {
      formTitle: "Enter your details",
      name: "Full Name",
      phone: "Phone Number",
      email: "Email",
      age: "Age",
      next: "Next",
      nationalityTitle: "Select your nationality and city",
      cityLabel: "Select your city",
      jobTitle: "Select your role",
      org: "Organizer",
      guard: "Guard",
      expTitle: "Your experience in organizing",
      expPlaceholder: "Write your experience or upload files/photos",
      save: "Save",
      success: "Your information has been saved successfully 🌴",
      wrongPass: "Incorrect password!",
      deleteConfirm: "Are you sure you want to delete all data?",
      noData: "No saved data found",
      allDeleted: "All data deleted",
    },
  };

  const t = texts[lang];

  // ===== الصفحة 2 =====
  if (document.getElementById("formTitle")) {
    document.getElementById("formTitle").textContent = t.formTitle;
    document.getElementById("name").placeholder = t.name;
    document.getElementById("phone").placeholder = t.phone;
    document.getElementById("email").placeholder = t.email;
    document.getElementById("age").placeholder = t.age;
    document.getElementById("nextBtn").textContent = t.next;
  }

  // ===== الصفحة 3 =====
  if (document.getElementById("nationalityTitle")) {
    document.getElementById("nationalityTitle").textContent = t.nationalityTitle;
    document.getElementById("nextBtn").textContent = t.next;

    const nationalitySelect = document.getElementById("nationality");
    nationalitySelect.innerHTML = "";

    const nationalities = lang === "ar"
      ? ["السعودية","مصر","اليمن","سوريا","الأردن","فلسطين","لبنان","العراق","السودان","تونس","الجزائر","المغرب","ليبيا","الكويت","الإمارات","البحرين","قطر","عُمان","تركيا","الهند","باكستان","الفلبين","إندونيسيا","ماليزيا","نيبال","إثيوبيا","الصومال","أفغانستان","فرنسا","ألمانيا","أمريكا","بريطانيا","كندا","إيطاليا","إسبانيا","أستراليا","الصين","كوريا الجنوبية","اليابان","روسيا","أخرى"]
      : ["Saudi Arabia","Egypt","Yemen","Syria","Jordan","Palestine","Lebanon","Iraq","Sudan","Tunisia","Algeria","Morocco","Libya","Kuwait","UAE","Bahrain","Qatar","Oman","Turkey","India","Pakistan","Philippines","Indonesia","Malaysia","Nepal","Ethiopia","Somalia","Afghanistan","France","Germany","USA","UK","Canada","Italy","Spain","Australia","China","South Korea","Japan","Russia","Other"];

    nationalities.forEach(n => {
      const opt = document.createElement("option");
      opt.value = n;
      opt.textContent = n;
      nationalitySelect.appendChild(opt);
    });

    const citySelect = document.getElementById("city");
    citySelect.innerHTML = "";
    const cities = lang === "ar"
      ? ["الرياض","جدة","مكة","المدينة","الدمام","الخبر","الطائف","تبوك","أبها","حائل","جازان","نجران"]
      : ["Riyadh","Jeddah","Makkah","Medina","Dammam","Khobar","Taif","Tabuk","Abha","Hail","Jazan","Najran"];

    const defaultCity = document.createElement("option");
    defaultCity.value = "";
    defaultCity.disabled = true;
    defaultCity.selected = true;
    defaultCity.textContent = t.cityLabel;
    citySelect.appendChild(defaultCity);

    cities.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      citySelect.appendChild(opt);
    });
  }

  // ===== الصفحة 4 =====
  if (document.getElementById("jobTitle")) {
    document.getElementById("jobTitle").textContent = t.jobTitle;
    document.getElementById("orgBtn").textContent = t.org;
    document.getElementById("guardBtn").textContent = t.guard;
  }

  // ===== الصفحة 5 =====
  if (document.getElementById("expTitle")) {
    document.getElementById("expTitle").textContent = t.expTitle;
    document.getElementById("experience").placeholder = t.expPlaceholder;
    document.getElementById("saveBtn").textContent = t.save;
  }
});

// ===== الصفحة 2: حفظ البيانات =====
function saveForm() {
  const data = {
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    email: document.getElementById("email").value,
    age: document.getElementById("age").value,
  };
  localStorage.setItem("userData", JSON.stringify(data));
  window.location.href = "page3.html";
}

// ===== الصفحة 3: الجنسية =====
function saveNationality() {
  let data = JSON.parse(localStorage.getItem("userData")) || {};
  const nationality = document.getElementById("nationality").value;
  const city = document.getElementById("city").value;

  if (!nationality || !city) {
    alert("⚠️ الرجاء اختيار الجنسية والمدينة / Please select nationality and city");
    return;
  }

  data.nationality = nationality;
  data.city = city;

  localStorage.setItem("userData", JSON.stringify(data));
  window.location.href = "page4.html";
}

// ===== الصفحة 4: الوظيفة =====
function selectJob(job) {
  let data = JSON.parse(localStorage.getItem("userData")) || {};
  data.job = job;
  localStorage.setItem("userData", JSON.stringify(data));
  window.location.href = "page5.html";
}

// ===== الصفحة 5: الخبرة (معدلة بالكامل) =====
function saveExperience() {
  const lang = localStorage.getItem("lang") || "ar";
  const msg = lang === "ar"
    ? "تم حفظ بياناتك بنجاح 🌴"
    : "Your information has been saved successfully 🌴";

  let data = JSON.parse(localStorage.getItem("userData")) || {};
  data.experience = document.getElementById("experience").value;

  // ✅ حفظ بيانات المستخدم الحالية
  localStorage.setItem("userData", JSON.stringify(data));

  // ✅ إضافة المستخدم لقائمة جميع المستخدمين
  let allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];
  allUsers.push(data);
  localStorage.setItem("allUsers", JSON.stringify(allUsers));

  alert(msg);
  window.location.href = "thankyou.html";
}

// ===== صفحة الأدمن =====
function checkAdmin() {
  const pass = document.getElementById("adminPass").value;
  const lang = localStorage.getItem("lang") || "ar";
  const correctPass = "2034ksa"; // نفس كلمة مرورك الحالية

  if (pass === correctPass) {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("dataSection").style.display = "block";
    loadUserData();
  } else {
    alert(lang === "ar" ? "❌ كلمة المرور غير صحيحة!" : "❌ Incorrect password!");
  }
}

// ===== تحميل البيانات في الأدمن =====
function loadUserData() {
  const lang = localStorage.getItem("lang") || "ar";
  const table = document.getElementById("userTable");
  const users = JSON.parse(localStorage.getItem("allUsers")) || [];
  const noData = lang === "ar" ? "لا توجد بيانات محفوظة" : "No saved data found";

  if (users.length === 0) {
    table.innerHTML = `<tr><td colspan='8'>${noData}</td></tr>`;
    return;
  }

  table.innerHTML = users.map(user => `
    <tr>
      <td>${user.name || "-"}</td>
      <td>${user.phone || "-"}</td>
      <td>${user.email || "-"}</td>
      <td>${user.age || "-"}</td>
      <td>${user.nationality || "-"}</td>
      <td>${user.city || "-"}</td>
      <td>${user.job || "-"}</td>
      <td>${user.experience || "-"}</td>
    </tr>
  `).join("");
}

// ===== حذف جميع البيانات =====
function clearAll() {
  const lang = localStorage.getItem("lang") || "ar";
  const confirmMsg = lang === "ar"
    ? "هل أنت متأكد أنك تريد حذف كل البيانات؟"
    : "Are you sure you want to delete all data?";
  const doneMsg = lang === "ar" ? "تم حذف جميع البيانات" : "All data deleted";

  if (confirm("🗑️ " + confirmMsg)) {
    localStorage.removeItem("allUsers");
    document.getElementById("userTable").innerHTML =
      `<tr><td colspan='8'>${doneMsg}</td></tr>`;
  }
}