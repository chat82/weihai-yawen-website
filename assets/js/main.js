const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = [...document.querySelectorAll(".site-nav a")];

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const serviceData = {
  drive: {
    tag: "Autonomous Driving",
    title: "智能驾驶全场景数据标注",
    text: "面向 L2-L4 智驾系统训练需求，覆盖道路目标、交通参与者、车道线、障碍物、点云空间位置及多传感器融合数据。",
    chips: ["图像 / 视频目标检测", "语义分割", "3D 点云标注", "多传感器融合"]
  },
  llm: {
    tag: "Large Models",
    title: "高质量大模型训练数据建设",
    text: "围绕大语言模型和行业应用模型，提供文本分类、实体识别、情感分析、问答配对及数据一致性校验。",
    chips: ["文本分类", "实体识别", "情感分析", "问答配对", "行业语料处理"]
  },
  custom: {
    tag: "Custom Delivery",
    title: "按业务目标定制标注流程",
    text: "根据客户数据类型、模型目标和验收标准，定制规则培训、批量执行、质量抽检与交付节奏。",
    chips: ["规则拆解", "样本试标", "批次管理", "质检反馈", "交付复盘"]
  }
};

const serviceButtons = [...document.querySelectorAll("[data-service]")];
const serviceTag = document.querySelector("#serviceTag");
const serviceTitle = document.querySelector("#serviceTitle");
const serviceText = document.querySelector("#serviceText");
const serviceChips = document.querySelector("#serviceChips");

serviceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.service;
    const data = serviceData[key];
    if (!data || !serviceTag || !serviceTitle || !serviceText || !serviceChips) return;

    serviceButtons.forEach((item) => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-selected", String(item === button));
    });

    serviceTag.textContent = data.tag;
    serviceTitle.textContent = data.title;
    serviceText.textContent = data.text;
    serviceChips.innerHTML = data.chips.map((chip) => `<span>${chip}</span>`).join("");
  });
});

const qualityData = {
  self: {
    title: "标注员自查",
    text: "完成基础规则核对、漏标错标检查与样本完整性确认。"
  },
  lead: {
    title: "质检员审查",
    text: "由质检员针对关键样本、疑难样本和批次规则一致性进行审查。"
  },
  qa: {
    title: "质控抽检",
    text: "由质控专员随机抽查交付成果，输出问题反馈并推动规则优化。"
  }
};

const qualityButtons = [...document.querySelectorAll("[data-quality]")];
const qualityTitle = document.querySelector("#qualityTitle");
const qualityText = document.querySelector("#qualityText");

qualityButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const data = qualityData[button.dataset.quality];
    if (!data || !qualityTitle || !qualityText) return;

    const activeButton = qualityButtons.find((item) => item.dataset.position === "top");
    const targetPosition = button.dataset.position || "top";
    if (activeButton && activeButton !== button) {
      activeButton.dataset.position = targetPosition;
      button.dataset.position = "top";
    }

    qualityButtons.forEach((item) => item.classList.toggle("active", item === button));
    qualityTitle.textContent = data.title;
    qualityText.textContent = data.text;
  });
});

const revealItems = [...document.querySelectorAll(".reveal")];
const counters = [...document.querySelectorAll("[data-count]")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function animateCounter(element) {
  const target = Number(element.dataset.count || 0);
  const suffix = element.dataset.suffix || "";
  const duration = Number(element.dataset.duration || 1900);
  const start = performance.now();

  element.classList.add("counting");
  element.textContent = "0";

  function tick(now) {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 4);
    element.textContent = `${Math.round(target * eased)}${progress === 1 ? suffix : ""}`;
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      element.classList.remove("counting");
    }
  }

  requestAnimationFrame(tick);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        if (entry.target.matches("[data-count]")) entry.target.dataset.animated = "false";
        return;
      }
      entry.target.classList.add("visible");
      if (entry.target.matches("[data-count]") && entry.target.dataset.animated !== "true") {
        entry.target.dataset.animated = "true";
        animateCounter(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => observer.observe(item));
counters.forEach((item) => observer.observe(item));

function updateHeaderAndNav() {
  const scrolled = window.scrollY > 24;
  header?.classList.toggle("scrolled", scrolled);

  let activeId = "";
  const offset = window.innerHeight * 0.34;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top < offset) activeId = `#${section.id}`;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === activeId);
  });
}

window.addEventListener("scroll", updateHeaderAndNav, { passive: true });
updateHeaderAndNav();

const tiltCards = [...document.querySelectorAll("[data-tilt]")];
tiltCards.forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-4px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

const glassTiltPanels = [...document.querySelectorAll("[data-glass-tilt]")];
glassTiltPanels.forEach((panel) => {
  panel.addEventListener("pointermove", (event) => {
    const rect = panel.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 7;
    const rotateX = (0.5 - py) * 6;

    panel.style.setProperty("--tilt-x", `${Math.round(px * 100)}%`);
    panel.style.setProperty("--tilt-y", `${Math.round(py * 100)}%`);
    panel.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
  });

  panel.addEventListener("pointerleave", () => {
    panel.style.transform = "";
    panel.style.setProperty("--tilt-x", "50%");
    panel.style.setProperty("--tilt-y", "40%");
  });
});

if (glassTiltPanels.length) {
  window.addEventListener(
    "pointermove",
    (event) => {
      glassTiltPanels.forEach((panel) => {
        const rect = panel.getBoundingClientRect();
        const inside =
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom;

        if (!inside) {
          panel.style.transform = "";
          panel.style.setProperty("--tilt-x", "50%");
          panel.style.setProperty("--tilt-y", "40%");
          return;
        }

        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        const rotateY = (px - 0.5) * 7;
        const rotateX = (0.5 - py) * 6;

        panel.style.setProperty("--tilt-x", `${Math.round(px * 100)}%`);
        panel.style.setProperty("--tilt-y", `${Math.round(py * 100)}%`);
        panel.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });
    },
    { passive: true }
  );
}

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const type = contactForm.querySelector('[name="type"]')?.value || "未选择";
    const scale = contactForm.querySelector('[name="scale"]')?.value || "未填写";
    const message = contactForm.querySelector('[name="message"]')?.value || "未填写";
    const subject = "威海亚文网络科技有限公司官网合作需求";
    const body = [
      "您好，我想咨询威海亚文网络科技有限公司的数据标注服务。",
      "",
      `项目方向：${type}`,
      `数据规模：${scale}`,
      `合作说明：${message}`,
      "",
      "请与我联系，谢谢。"
    ].join("\n");

    window.location.href = `mailto:jx100686751@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

const canvas = document.querySelector("#constellation");
const ctx = canvas?.getContext("2d");
const pointer = { x: 0, y: 0, active: false };
let particles = [];
let width = 0;
let height = 0;
let dpr = 1;

function resizeCanvas() {
  if (!canvas || !ctx) return;
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const count = Math.min(96, Math.max(42, Math.floor((width * height) / 15000)));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.36,
    vy: (Math.random() - 0.5) * 0.36,
    r: Math.random() * 1.9 + 0.5
  }));
}

function drawConstellation() {
  if (!ctx) return;
  ctx.clearRect(0, 0, width, height);

  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < -20) p.x = width + 20;
    if (p.x > width + 20) p.x = -20;
    if (p.y < -20) p.y = height + 20;
    if (p.y > height + 20) p.y = -20;

    if (pointer.active) {
      const dx = pointer.x - p.x;
      const dy = pointer.y - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 150) {
        p.x -= dx * 0.0028;
        p.y -= dy * 0.0028;
      }
    }
  });

  for (let i = 0; i < particles.length; i += 1) {
    for (let j = i + 1; j < particles.length; j += 1) {
      const a = particles[i];
      const b = particles[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < 124) {
        ctx.strokeStyle = `rgba(89, 230, 255, ${0.13 * (1 - dist / 124)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  particles.forEach((p) => {
    ctx.fillStyle = "rgba(244, 251, 255, 0.72)";
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(drawConstellation);
}

if (canvas && ctx && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  resizeCanvas();
  drawConstellation();
  window.addEventListener("resize", resizeCanvas, { passive: true });
  window.addEventListener("pointermove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  });
  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  });
}

const canUseCursorTrail =
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canUseCursorTrail) {
  const trailCount = 14;
  const core = document.createElement("div");
  const dots = Array.from({ length: trailCount }, (_, index) => {
    const dot = document.createElement("i");
    dot.className = "cursor-trail-dot";
    const scale = 1 - index / (trailCount * 1.18);
    dot.style.width = `${Math.max(3, 11 * scale)}px`;
    dot.style.height = `${Math.max(3, 11 * scale)}px`;
    dot.style.opacity = String(Math.max(0.14, 0.72 * scale));
    document.body.appendChild(dot);
    return { element: dot, x: window.innerWidth / 2, y: window.innerHeight / 2 };
  });

  core.className = "cursor-core";
  document.body.appendChild(core);

  const cursor = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };

  window.addEventListener(
    "pointermove",
    (event) => {
      cursor.x = event.clientX;
      cursor.y = event.clientY;
      if (!cursor.active) {
        cursor.active = true;
        document.body.classList.add("cursor-active");
        dots.forEach((dot) => {
          dot.x = cursor.x;
          dot.y = cursor.y;
        });
      }
    },
    { passive: true }
  );

  window.addEventListener("pointerleave", () => {
    cursor.active = false;
    document.body.classList.remove("cursor-active");
  });

  function animateCursorTrail() {
    const coreTransform = `translate3d(${cursor.x - 8}px, ${cursor.y - 8}px, 0)`;
    core.style.transform = coreTransform;

    dots.forEach((dot, index) => {
      const target = index === 0 ? cursor : dots[index - 1];
      const ease = 0.32 - Math.min(index * 0.012, 0.16);
      dot.x += (target.x - dot.x) * ease;
      dot.y += (target.y - dot.y) * ease;
      dot.element.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0) translate(-50%, -50%)`;
    });

    requestAnimationFrame(animateCursorTrail);
  }

  animateCursorTrail();
}
