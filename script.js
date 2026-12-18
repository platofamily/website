(function () {
  const data = window.PLATO_DATA;
  if (!data) return;

  const THEME_KEY = "plato_theme_mode";
  const body = document.body;

  function applyTheme(mode) {
    const isNight = mode === "night";
    if (isNight) {
      body.setAttribute("data-theme", "night");
    } else {
      body.removeAttribute("data-theme");
    }
    localStorage.setItem(THEME_KEY, isNight ? "night" : "day");
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.textContent = isNight ? "نور أثينا" : "ليالي الأكاديميا";
      btn.setAttribute("aria-pressed", String(isNight));
    }
  }

  function initPreloader() {
    const preloader = document.getElementById("preloader");
    const enterBtn = document.getElementById("enterSiteBtn");
    const sculpture = document.getElementById("preloaderSculpture");
    if (!preloader) return;

    const pcBg = data.meta.assets.preloaderDesktop;
    const mobileBg = data.meta.assets.preloaderMobile;
    preloader.style.setProperty("--preloader-bg", `url("${pcBg}")`);
    preloader.style.setProperty("--preloader-bg-mobile", `url("${mobileBg}")`);

    if (sculpture) {
      sculpture.src = data.meta.assets.sculpture;
      sculpture.alt = "مجسم أفلاطون - أسرة PLATO";
    }

    const dismiss = () => preloader.classList.add("is-hidden");
    enterBtn?.addEventListener("click", dismiss);
    setTimeout(dismiss, 2400);
  }

  function renderBrandAndHero() {
    document.title = data.meta.title;

    const logo = document.getElementById("brandLogo");
    if (logo) {
      logo.src = data.meta.assets.logo;
      logo.alt = "شعار أسرة PLATO";
    }

    const heroImg = document.getElementById("heroCover");
    if (heroImg) {
      heroImg.src = data.meta.assets.coverPage;
      heroImg.alt = "غلاف موقع أسرة PLATO";
    }

    const leadershipBox = document.getElementById("leadershipStrip");
    if (leadershipBox) {
      const { coordinatorTitle, coordinatorName, viceCoordinatorTitle, viceCoordinatorName } =
        data.meta.leadership;
      leadershipBox.innerHTML = `
        <span class="leader-pill"><strong>${coordinatorTitle}:</strong> ${coordinatorName}</span>
        <span class="leader-pill"><strong>${viceCoordinatorTitle}:</strong> ${viceCoordinatorName}</span>
      `;
    }

    const aboutSummary = document.getElementById("aboutSummary");
    if (aboutSummary) aboutSummary.textContent = data.about.summary;

    const aboutList = document.getElementById("aboutHighlights");
    if (aboutList) {
      aboutList.innerHTML = data.about.highlights.map((item) => `<li>${item}</li>`).join("");
    }
  }

  function renderLevels() {
    const grid = document.getElementById("levelsGrid");
    if (!grid) return;

    grid.innerHTML = data.levels
      .map(
        (lvl) => `
          <article class="card">
            <img class="card__media" src="${lvl.cover}" alt="${lvl.name}" loading="lazy" />
            <div class="card__body">
              <h3 class="card__title">${lvl.name}</h3>
              <p class="card__meta">${lvl.description}</p>
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderRamadan() {
    const cover = document.getElementById("ramadanCover");
    if (cover) {
      cover.src = data.ramadanIftar.cover;
      cover.alt = "غلاف إفطارات رمضان - أسرة PLATO";
    }

    const desc = document.getElementById("ramadanDesc");
    if (desc) desc.textContent = data.ramadanIftar.description;

    const thumbs = document.getElementById("ramadanThumbs");
    if (thumbs) {
      thumbs.innerHTML = data.ramadanIftar.images
        .map(
          (src, idx) => `
            <img
              class="thumb"
              src="${src}"
              alt="إفطار رمضان - صورة ${idx + 1}"
              loading="lazy"
              data-lightbox="${src}"
            />
          `
        )
        .join("");
    }

    const videosGrid = document.getElementById("ramadanVideosGrid");
    if (videosGrid) {
      videosGrid.innerHTML = data.ramadanIftar.videos
        .map(
          (vid) => `
            <article class="card">
              <video class="card__media" controls preload="metadata" src="${vid.src}"></video>
              <div class="card__body">
                <h3 class="card__title">${vid.title}</h3>
              </div>
            </article>
          `
        )
        .join("");
    }
  }

  function renderAlbums() {
    const grid = document.getElementById("albumsGrid");
    if (!grid) return;

    grid.innerHTML = data.albums
      .map(
        (album) => `
          <article class="card">
            <img class="card__media" src="${album.cover}" alt="${album.title}" loading="lazy" />
            <div class="card__body">
              <h3 class="card__title">${album.title}</h3>
              <p class="card__meta">${album.count} صورة موثقة</p>
              <button class="btn-soft" type="button" data-open-album="${album.id}">فتح الألبوم</button>
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderDepartmentVideos() {
    const grid = document.getElementById("departmentVideosGrid");
    if (!grid) return;

    grid.innerHTML = data.videos
      .map(
        (vid) => `
          <article class="card">
            <video class="card__media" controls preload="metadata" src="${vid.src}"></video>
            <div class="card__body">
              <h3 class="card__title">${vid.title}</h3>
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderFooter() {
    const el = document.getElementById("copyrightText");
    if (el) el.textContent = data.footer.copyright;
  }

  function initDrawer() {
    const openBtn = document.getElementById("drawerOpenBtn");
    const closeBtn = document.getElementById("drawerCloseBtn");
    const drawer = document.getElementById("navDrawer");
    const backdrop = document.getElementById("drawerBackdrop");

    const setOpen = (open) => {
      drawer?.classList.toggle("is-open", open);
      backdrop?.classList.toggle("is-open", open);
      drawer?.setAttribute("aria-hidden", String(!open));
    };

    openBtn?.addEventListener("click", () => setOpen(true));
    closeBtn?.addEventListener("click", () => setOpen(false));
    backdrop?.addEventListener("click", () => setOpen(false));
    drawer?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  }

  function initModalsAndLightbox() {
    const albumModal = document.getElementById("albumModal");
    const albumTitle = document.getElementById("albumModalTitle");
    const albumGrid = document.getElementById("albumModalGrid");
    const closeAlbumBtn = document.getElementById("closeAlbumModal");

    const lightbox = document.getElementById("lightboxModal");
    const lightboxImg = document.getElementById("lightboxImg");
    const closeLightboxBtn = document.getElementById("closeLightbox");

    const openLightbox = (src, alt = "معاينة الصورة") => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = src;
      lightboxImg.alt = alt;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
    };

    document.addEventListener("click", (e) => {
      const albumBtn = e.target.closest("[data-open-album]");
      if (albumBtn && albumModal && albumGrid) {
        const album = data.albums.find((a) => a.id === albumBtn.dataset.openAlbum);
        if (!album) return;
        albumTitle.textContent = album.title;
        albumGrid.innerHTML = album.items
          .map(
            (src, i) =>
              `<img src="${src}" alt="${album.title} - ${i + 1}" loading="lazy" data-lightbox="${src}" />`
          )
          .join("");
        albumModal.classList.add("is-open");
        albumModal.setAttribute("aria-hidden", "false");
        return;
      }

      const lbTarget = e.target.closest("[data-lightbox]");
      if (lbTarget) {
        openLightbox(lbTarget.dataset.lightbox, lbTarget.alt);
      }
    });

    closeAlbumBtn?.addEventListener("click", () => {
      albumModal?.classList.remove("is-open");
      albumModal?.setAttribute("aria-hidden", "true");
    });

    albumModal?.addEventListener("click", (e) => {
      if (e.target === albumModal) {
        albumModal.classList.remove("is-open");
        albumModal.setAttribute("aria-hidden", "true");
      }
    });

    closeLightboxBtn?.addEventListener("click", () => {
      lightbox?.classList.remove("is-open");
      lightbox?.setAttribute("aria-hidden", "true");
    });

    lightbox?.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        albumModal?.classList.remove("is-open");
        lightbox?.classList.remove("is-open");
      }
    });
  }

  function initBottomNavHighlight() {
    const links = Array.from(document.querySelectorAll(".bottom-nav__item"));
    if (!links.length) return;

    const sections = links
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          links.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === id));
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || "day";
  applyTheme(savedTheme);

  document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
    const next = body.getAttribute("data-theme") === "night" ? "day" : "night";
    applyTheme(next);
  });

  initPreloader();
  renderBrandAndHero();
  renderLevels();
  renderRamadan();
  renderAlbums();
  renderDepartmentVideos();
  renderFooter();
  initDrawer();
  initModalsAndLightbox();
  initBottomNavHighlight();
})();