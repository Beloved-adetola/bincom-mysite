// ========== Helpers ==========
    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);

    // ========== Year ==========
    $("#year").textContent = new Date().getFullYear();

    // ========== Theme Toggle (Saved in localStorage) ==========
    const themeBtn = $("#themeBtn");
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") document.body.classList.add("light");

    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("light");
      localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
    });

    // ========== Active Nav Link on Scroll ==========
    const navLinks = $$(".nav-link");
    const sections = ["#home","#about","#gallery","#experience","#projects","#contact"].map(id => $(id));

    const setActive = () => {
      const y = window.scrollY + 140; // offset for sticky header
      let current = sections[0].id;

      for (const sec of sections) {
        if (sec.offsetTop <= y) current = sec.id;
      }

      navLinks.forEach(a => {
        a.classList.toggle("active", a.getAttribute("href") === "#" + current);
      });
    };
    window.addEventListener("scroll", setActive);
    setActive();

    // ========== Project Filtering ==========
    const filterBtns = $$(".filter-btn");
    const projects = $$(".project");

    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;
        projects.forEach(p => {
          const type = p.dataset.type;
          p.style.display = (filter === "all" || type === filter) ? "grid" : "none";
        });
      });
    });

    // ========== Contact Form Validation ==========
    const form = $("#contactForm");
    const toast = $("#toast");

    function showToast(message, ok = true) {
      toast.textContent = message;
      toast.className = "toast " + (ok ? "ok" : "bad");
      toast.style.display = "block";
      setTimeout(() => (toast.style.display = "none"), 3200);
    }

    function validEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fullName = $("#fullName").value.trim();
      const email = $("#email").value.trim();
      const message = $("#message").value.trim();

      if (!fullName) return showToast("Name is required.", false);
      if (!email || !validEmail(email)) return showToast("Enter a valid email.", false);
      if (!message || message.length < 5) return showToast("Message is too short.", false);

      // No backend here—just a demo success.
      form.reset();
      showToast("Message validated ✅ (Connect this to an API/email later).", true);
    });

    // ========== Image Placeholders (Replaceable) ==========
    // Option A (recommended): put real images in a folder and update these paths.
    // Example: "images/me1.jpg", "images/friends1.jpg", etc.
    // Option B: leave as placeholder SVGs (current default).

    const placeholder = (label) => {
      const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800">
          <defs>
            <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stop-color="#7c5cff"/>
              <stop offset="100%" stop-color="#22c55e"/>
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#g)"/>
          <rect x="60" y="60" width="1080" height="680" rx="40" fill="rgba(0,0,0,0.25)"/>
          <text x="50%" y="47%" text-anchor="middle" font-size="60" fill="white" font-family="Arial" font-weight="700">
            Replace Image
          </text>
          <text x="50%" y="56%" text-anchor="middle" font-size="34" fill="white" font-family="Arial" font-weight="600" opacity="0.9">
            ${label}
          </text>
          <text x="50%" y="64%" text-anchor="middle" font-size="26" fill="white" font-family="Arial" opacity="0.85">
            Update the src in the JS mapping
          </text>
        </svg>
      `;
      return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
    };

    // Change these later to real files:
    const imageMap = {
      img1: "images/1.jpg",
      img2: "images/2.jpg",
      img3: "images/3.jpg",
      img4: "images/4.png",
      img5: placeholder("images/me3.jpg"),
      img6: placeholder("images/friends3.jpg"),
    };

    Object.entries(imageMap).forEach(([id, src]) => {
      const el = document.getElementById(id);
      if (el) el.src = src;
    });