// Скрипти сайту «Моє рідне місто — Тернопіль» (динамізація контенту)
// Автор: Домбрович Каміла

document.addEventListener("DOMContentLoaded", function () {

  // 1. Інформер «Поточний час у Тернополі» у шапці сайту
  var clock = document.getElementById("clock");
  function tick() {
    var now = new Date();
    var time = now.toLocaleTimeString("uk-UA", { timeZone: "Europe/Kyiv", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    var date = now.toLocaleDateString("uk-UA", { timeZone: "Europe/Kyiv", day: "numeric", month: "long" });
    clock.textContent = "Тернопіль · " + date + " · " + time;
  }
  if (clock) { tick(); setInterval(tick, 1000); }

  // 2. Скільки років місту (засноване у 1540 році)
  var age = document.getElementById("cityAge");
  if (age) { age.textContent = new Date().getFullYear() - 1540; }

  // 3. Блок «Чи знаєте ви?» — факти змінюються автоматично і за кнопкою
  var facts = [
    "Назва Тернопіль означає «місто Тарновського» — на честь засновника.",
    "Тернопільський став з’явився ще у 1548 році завдяки греблі на Сереті.",
    "У 1918 році Тернопіль був тимчасовою столицею ЗУНР.",
    "Площа Тернопільського ставу — близько 289 гектарів.",
    "Церкву Різдва Христового будували як частину оборонних укріплень міста."
  ];
  var factEl = document.getElementById("fact");
  var i = 0;
  function nextFact() {
    i = (i + 1) % facts.length;
    factEl.style.opacity = 0;
    setTimeout(function () { factEl.textContent = facts[i]; factEl.style.opacity = 1; }, 250);
  }
  if (factEl) {
    factEl.style.transition = "opacity .25s";
    document.getElementById("nextFact").addEventListener("click", nextFact);
    setInterval(nextFact, 7000);
  }

  // 4. Фотогалерея: клік виводить фото на передній план (z-index)
  var gallery = document.getElementById("photoGallery");
  if (gallery) {
    var top = 10;
    gallery.querySelectorAll("figure").forEach(function (f) {
      f.addEventListener("click", function () { top += 1; f.style.zIndex = top; });
    });
  }

  // 5. Кнопка «На початок сторінки»
  var toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.style.display = window.scrollY > 400 ? "block" : "none";
    });
    toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  // 6. Перевірка форми відгуку
  var form = document.getElementById("feedbackForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      function check(id, cond, msg) {
        document.getElementById(id + "Err").textContent = cond ? "" : msg;
        if (!cond) ok = false;
      }
      var name = form.elements["name"].value.trim();
      var email = form.elements["email"].value.trim();
      var msg = form.elements["msg"].value.trim();
      check("name", name.length >= 2, "Введіть ім’я (щонайменше 2 літери).");
      check("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), "Введіть коректну адресу e-mail.");
      check("msg", msg.length >= 10, "Напишіть відгук (щонайменше 10 символів).");
      if (!ok) return;
      var rate = form.querySelector("input[name=rate]:checked").value;
      var thanks = document.getElementById("thanks");
      thanks.innerHTML = "<b>Дякую, " + name.replace(/[<>&]/g, "") + "!</b> Ваш відгук з оцінкою " + rate +
        " з 5 отримано. Сподіваюся, ви колись завітаєте до Тернополя!";
      thanks.style.display = "block";
      form.reset();
    });
  }
});
