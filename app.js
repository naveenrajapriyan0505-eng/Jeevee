(function () {
  "use strict";

  const config = window.SHOP_CONFIG || {};
  const whatsappNumber = String(config.whatsappNumber || "919360540752").replace(/\D/g, "");
  const whatsappDisplay = config.whatsappDisplay || "+91 93605 40752";
  const shopName = config.shopName || "Online Service Shop";

  function buildWhatsAppUrl(message) {
    const text = message ? `?text=${encodeURIComponent(message)}` : "";
    return `https://wa.me/${whatsappNumber}${text}`;
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "0 KB";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ---------------------------------------------------------------------------
  // 1. Hydrate Shop Branding & Contact Details from config.js
  // ---------------------------------------------------------------------------
  function hydrateShopDetails() {
    document.title = `${shopName} — Digital Services & Xerox Center`;

    document.querySelectorAll("[data-shop-name]").forEach((el) => {
      el.textContent = shopName;
    });

    document.querySelectorAll("[data-whatsapp-display]").forEach((el) => {
      el.textContent = whatsappDisplay;
    });

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el && text) el.textContent = text;
    };

    setText("location-badge", config.locationBadge);
    setText("shop-tagline", config.tagline);
    setText("shop-address", config.address);
    setText("contact-service-note", config.serviceNote);
    setText("current-year", String(new Date().getFullYear()));

    const heroWaLink = document.getElementById("hero-whatsapp-link");
    if (heroWaLink) {
      heroWaLink.href = buildWhatsAppUrl(
        `Hello ${shopName}, I would like to enquire about your services.`
      );
    }

    const contactWaLink = document.getElementById("contact-whatsapp-link");
    if (contactWaLink) {
      contactWaLink.href = buildWhatsAppUrl(
        `Hello ${shopName}, I have a question regarding your services.`
      );
    }

    const hoursList = document.getElementById("shop-hours-list");
    if (hoursList && Array.isArray(config.shopHours)) {
      hoursList.innerHTML = config.shopHours
        .map(
          (entry) => `
          <div>
            <dt>${escapeHtml(entry.days)}</dt>
            <dd>${escapeHtml(entry.time)}</dd>
          </div>`
        )
        .join("");
    }
  }

  // ---------------------------------------------------------------------------
  // 2. Navigation Drawer (Mobile)
  // ---------------------------------------------------------------------------
  function initNavigation() {
    const navToggle = document.getElementById("nav-toggle");
    const primaryNav = document.getElementById("primary-nav");
    if (!navToggle || !primaryNav) return;

    const closeNav = () => {
      primaryNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("open")) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 3. Services Rendering & Filtering
  // ---------------------------------------------------------------------------
  function initServices() {
    const categories = Array.isArray(config.serviceCategories)
      ? config.serviceCategories
      : [];
    const container = document.getElementById("services-container");
    const pillsContainer = document.getElementById("category-pills");
    const searchInput = document.getElementById("service-search");
    const emptyState = document.getElementById("services-empty");

    if (!container || !pillsContainer) return;

    let activeCategory = "all";
    let searchQuery = "";

    // Build category filter pills
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill";
      btn.dataset.filter = cat.id;
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = cat.title;
      pillsContainer.appendChild(btn);
    });

    function renderServices() {
      const query = searchQuery.trim().toLowerCase();
      const filteredCategories = categories
        .filter((cat) => activeCategory === "all" || cat.id === activeCategory)
        .map((cat) => {
          if (!query) return cat;
          const catMatches =
            cat.title.toLowerCase().includes(query) ||
            (cat.summary || "").toLowerCase().includes(query);
          if (catMatches) return cat;

          const matchingItems = (cat.items || []).filter((item) => {
            const hay = [
              item.title,
              item.description,
              ...(item.requirements || [])
            ]
              .join(" ")
              .toLowerCase();
            return hay.includes(query);
          });
          return { ...cat, items: matchingItems };
        })
        .filter((cat) => Array.isArray(cat.items) && cat.items.length > 0);

      if (filteredCategories.length === 0) {
        container.innerHTML = "";
        if (emptyState) emptyState.hidden = false;
        return;
      }

      if (emptyState) emptyState.hidden = true;

      container.innerHTML = filteredCategories
        .map((cat) => {
          const cardsHtml = cat.items
            .map((item) => {
              const reqs = Array.isArray(item.requirements)
                ? item.requirements
                : [];
              const reqHtml = reqs.length
                ? `
                  <div>
                    <p class="req-heading">What to provide</p>
                    <ul class="req-list">
                      ${reqs.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
                    </ul>
                  </div>`
                : "";

              const waMsg = `${item.whatsappText || `Hello, I want to enquire about ${item.title}.`}\n\nShop: ${shopName}`;
              const waHref = buildWhatsAppUrl(waMsg);

              return `
                <article class="service-card">
                  <div>
                    <h4>${escapeHtml(item.title)}</h4>
                    <p class="service-desc">${escapeHtml(item.description)}</p>
                    ${reqHtml}
                  </div>
                  <div class="service-card-footer">
                    <a
                      class="btn btn-whatsapp"
                      href="${escapeHtml(waHref)}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Enquire on WhatsApp
                    </a>
                  </div>
                </article>`;
            })
            .join("");

          return `
            <section class="category-block" id="category-${escapeHtml(cat.id)}" aria-labelledby="cat-title-${escapeHtml(cat.id)}">
              <div class="category-header">
                <div>
                  <h3 class="category-title" id="cat-title-${escapeHtml(cat.id)}">${escapeHtml(cat.title)}</h3>
                  <p class="category-summary">${escapeHtml(cat.summary || "")}</p>
                </div>
                ${cat.badge ? `<span class="category-badge">${escapeHtml(cat.badge)}</span>` : ""}
              </div>
              <div class="service-cards-grid">
                ${cardsHtml}
              </div>
            </section>`;
        })
        .join("");
    }

    pillsContainer.addEventListener("click", (event) => {
      const btn = event.target.closest("button[data-filter]");
      if (!btn) return;
      activeCategory = btn.dataset.filter || "all";

      pillsContainer.querySelectorAll("button[data-filter]").forEach((pill) => {
        const isSelected = pill === btn;
        pill.classList.toggle("active", isSelected);
        pill.setAttribute("aria-pressed", String(isSelected));
      });
      renderServices();
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value;
        renderServices();
      });
    }

    renderServices();
  }

  // ---------------------------------------------------------------------------
  // 4. Xerox Copy Order Form, File Previews & Validation
  // ---------------------------------------------------------------------------
  function initXeroxOrderForm() {
    const form = document.getElementById("xerox-form");
    if (!form) return;

    const settings = config.xeroxSettings || {};
    const maxFileSizeMB = Number(settings.maxFileSizeMB || 15);
    const maxFileSizeBytes = maxFileSizeMB * 1024 * 1024;
    const acceptedMimes = settings.acceptedMimeTypes || [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/bmp"
    ];
    const acceptedExts = settings.acceptedExtensions || [
      ".jpg",
      ".jpeg",
      ".png",
      ".webp",
      ".gif",
      ".bmp"
    ];

    const nameInput = document.getElementById("customer-name");
    const phoneInput = document.getElementById("customer-phone");
    const copyInput = document.getElementById("copy-count");
    const sizeSelect = document.getElementById("paper-size");
    const instructionsInput = document.getElementById("xerox-instructions");
    const formAlert = document.getElementById("xerox-form-alert");
    const successBox = document.getElementById("xerox-success-box");
    const keptFilesList = document.getElementById("xerox-kept-files-list");
    const fallbackWaLink = document.getElementById("xerox-fallback-wa-link");
    const shareFilesBtn = document.getElementById("xerox-share-files-btn");
    const successShareBtn = document.getElementById("xerox-success-share-btn");
    const copyShopNumberBtn = document.getElementById("copy-shop-number-btn");
    const mediaActionStatus = document.getElementById("media-action-status");

    const summarySpec = document.getElementById("summary-spec");
    const summaryFront = document.getElementById("summary-front");
    const summaryBack = document.getElementById("summary-back");

    function supportsWebShareWithFiles() {
      if (typeof navigator.share !== "function" || typeof navigator.canShare !== "function") {
        return false;
      }
      try {
        const probeFile = new File([""], "probe.png", { type: "image/png" });
        return navigator.canShare({ files: [probeFile] });
      } catch (_err) {
        return false;
      }
    }

    function supportsImageClipboard() {
      return (
        typeof ClipboardItem !== "undefined" &&
        Boolean(navigator.clipboard) &&
        typeof navigator.clipboard.write === "function"
      );
    }

    const canShareMediaFiles = supportsWebShareWithFiles();
    const canCopyImages = supportsImageClipboard();

    if (canShareMediaFiles) {
      if (shareFilesBtn) shareFilesBtn.hidden = false;
      if (successShareBtn) successShareBtn.hidden = false;
    }

    function showMediaStatus(message) {
      if (!mediaActionStatus) return;
      mediaActionStatus.textContent = message;
      mediaActionStatus.hidden = false;
    }

    function fileToPngBlob(file) {
      return new Promise((resolve, reject) => {
        if (file.type === "image/png") {
          resolve(file);
          return;
        }
        const img = new Image();
        const url = URL.createObjectURL(file);
        img.onload = () => {
          try {
            const canvas = document.createElement("canvas");
            canvas.width = img.naturalWidth || img.width;
            canvas.height = img.naturalHeight || img.height;
            const ctx = canvas.getContext("2d");
            if (!ctx) {
              URL.revokeObjectURL(url);
              reject(new Error("Canvas not available"));
              return;
            }
            ctx.drawImage(img, 0, 0);
            canvas.toBlob((blob) => {
              URL.revokeObjectURL(url);
              if (blob) {
                resolve(blob);
              } else {
                reject(new Error("Could not convert image to PNG"));
              }
            }, "image/png");
          } catch (err) {
            URL.revokeObjectURL(url);
            reject(err);
          }
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          reject(new Error("Failed to load image for clipboard copy"));
        };
        img.src = url;
      });
    }

    async function copyImageFileToClipboard(file, buttonEl, originalLabel) {
      if (!file || !canCopyImages) return;
      try {
        const pngBlobPromise = fileToPngBlob(file);
        try {
          await navigator.clipboard.write([
            new ClipboardItem({ "image/png": pngBlobPromise })
          ]);
        } catch (_promiseUnsupported) {
          const blob = await pngBlobPromise;
          await navigator.clipboard.write([
            new ClipboardItem({ "image/png": blob })
          ]);
        }
        if (buttonEl) {
          buttonEl.textContent = "Copied! Paste in WhatsApp";
          setTimeout(() => {
            buttonEl.textContent = originalLabel;
          }, 2600);
        }
        showMediaStatus(
          `"${file.name}" copied to clipboard! Open the WhatsApp chat and press Ctrl+V (or Paste) to send the image.`
        );
      } catch (_err) {
        showMediaStatus(
          `Could not copy "${file.name}" automatically in this browser. Please attach it using the paperclip/gallery icon in WhatsApp.`
        );
      }
    }

    const fileSlots = {
      front: {
        required: true,
        file: null,
        objectUrl: null,
        label: "Front image",
        card: document.getElementById("front-upload-card"),
        input: document.getElementById("front-image-input"),
        emptyState: document.getElementById("front-empty-state"),
        previewBox: document.getElementById("front-preview-box"),
        previewImg: document.getElementById("front-preview-img"),
        filenameEl: document.getElementById("front-filename"),
        filesizeEl: document.getElementById("front-filesize"),
        copyBtn: document.getElementById("front-copy-btn"),
        replaceBtn: document.getElementById("front-replace-btn"),
        removeBtn: document.getElementById("front-remove-btn"),
        errorEl: document.getElementById("front-image-error")
      },
      back: {
        required: false,
        file: null,
        objectUrl: null,
        label: "Back image",
        card: document.getElementById("back-upload-card"),
        input: document.getElementById("back-image-input"),
        emptyState: document.getElementById("back-empty-state"),
        previewBox: document.getElementById("back-preview-box"),
        previewImg: document.getElementById("back-preview-img"),
        filenameEl: document.getElementById("back-filename"),
        filesizeEl: document.getElementById("back-filesize"),
        copyBtn: document.getElementById("back-copy-btn"),
        replaceBtn: document.getElementById("back-replace-btn"),
        removeBtn: document.getElementById("back-remove-btn"),
        errorEl: document.getElementById("back-image-error")
      }
    };

    function setFieldError(inputEl, errorEl, message) {
      if (errorEl) {
        errorEl.textContent = message || "";
        errorEl.hidden = !message;
      }
      if (inputEl) {
        if (message) {
          inputEl.setAttribute("aria-invalid", "true");
        } else {
          inputEl.removeAttribute("aria-invalid");
        }
      }
    }

    function setSlotError(slot, message) {
      if (slot.card) slot.card.classList.toggle("has-error", Boolean(message));
      setFieldError(slot.input, slot.errorEl, message);
    }

    function isSupportedImageFile(file) {
      const lowerName = (file.name || "").toLowerCase();
      const hasValidExt = acceptedExts.some((ext) => lowerName.endsWith(ext));
      const hasValidMime = file.type ? acceptedMimes.includes(file.type.toLowerCase()) : false;
      return hasValidMime || hasValidExt;
    }

    function updateLiveSummary() {
      const copies = Number(copyInput.value) || 1;
      const copyWord = copies === 1 ? "copy" : "copies";
      const size = sizeSelect.value;
      const colorRadio = form.querySelector('input[name="printColor"]:checked');
      const color = colorRadio ? colorRadio.value : "Black & White";

      if (summarySpec) {
        summarySpec.textContent = `${copies} ${copyWord} • ${size} • ${color}`;
      }
      if (summaryFront) {
        summaryFront.textContent = fileSlots.front.file
          ? `${fileSlots.front.file.name} (${formatBytes(fileSlots.front.file.size)})`
          : "Not selected yet";
      }
      if (summaryBack) {
        summaryBack.textContent = fileSlots.back.file
          ? `${fileSlots.back.file.name} (${formatBytes(fileSlots.back.file.size)})`
          : "Not selected (optional)";
      }
    }

    function clearSlot(slot) {
      if (slot.objectUrl) {
        URL.revokeObjectURL(slot.objectUrl);
        slot.objectUrl = null;
      }
      slot.file = null;
      if (slot.input) slot.input.value = "";
      if (slot.previewImg) slot.previewImg.removeAttribute("src");
      if (slot.filenameEl) slot.filenameEl.textContent = "";
      if (slot.filesizeEl) slot.filesizeEl.textContent = "";
      if (slot.previewBox) slot.previewBox.hidden = true;
      if (slot.emptyState) slot.emptyState.hidden = false;
      updateLiveSummary();
    }

    function applyFileToSlot(slot, file) {
      if (!file) return;

      if (!isSupportedImageFile(file)) {
        clearSlot(slot);
        setSlotError(
          slot,
          `Unsupported file type "${file.name}". Please upload an image file (JPG, PNG, WEBP, GIF, or BMP).`
        );
        return;
      }

      if (file.size > maxFileSizeBytes) {
        clearSlot(slot);
        setSlotError(
          slot,
          `File "${file.name}" is ${formatBytes(file.size)}. Maximum allowed size is ${maxFileSizeMB} MB.`
        );
        return;
      }

      if (slot.objectUrl) {
        URL.revokeObjectURL(slot.objectUrl);
      }

      slot.file = file;
      slot.objectUrl = URL.createObjectURL(file);

      if (slot.previewImg) slot.previewImg.src = slot.objectUrl;
      if (slot.filenameEl) slot.filenameEl.textContent = file.name;
      if (slot.filesizeEl) slot.filesizeEl.textContent = formatBytes(file.size);
      if (slot.copyBtn) slot.copyBtn.hidden = !canCopyImages;
      if (slot.emptyState) slot.emptyState.hidden = true;
      if (slot.previewBox) slot.previewBox.hidden = false;

      setSlotError(slot, "");
      updateLiveSummary();
    }

    // Bind front and back upload slots uniformly
    Object.values(fileSlots).forEach((slot) => {
      if (slot.input) {
        slot.input.addEventListener("change", () => {
          const picked = slot.input.files && slot.input.files[0];
          if (picked) {
            applyFileToSlot(slot, picked);
          }
        });
      }

      if (slot.copyBtn) {
        slot.copyBtn.addEventListener("click", () => {
          copyImageFileToClipboard(slot.file, slot.copyBtn, "Copy Image");
        });
      }

      if (slot.replaceBtn && slot.input) {
        slot.replaceBtn.addEventListener("click", () => {
          slot.input.value = "";
          slot.input.click();
        });
      }

      if (slot.removeBtn) {
        slot.removeBtn.addEventListener("click", () => {
          clearSlot(slot);
          setSlotError(slot, "");
        });
      }
    });

    // Live summary & error clearing on field input
    const nameError = document.getElementById("customer-name-error");
    const phoneError = document.getElementById("customer-phone-error");
    const copyError = document.getElementById("copy-count-error");
    const sizeError = document.getElementById("paper-size-error");

    nameInput.addEventListener("input", () => setFieldError(nameInput, nameError, ""));
    phoneInput.addEventListener("input", () => setFieldError(phoneInput, phoneError, ""));
    copyInput.addEventListener("input", () => {
      setFieldError(copyInput, copyError, "");
      updateLiveSummary();
    });
    sizeSelect.addEventListener("change", () => {
      setFieldError(sizeSelect, sizeError, "");
      updateLiveSummary();
    });
    form.querySelectorAll('input[name="printColor"]').forEach((radio) => {
      radio.addEventListener("change", updateLiveSummary);
    });

    function normalizeAndValidatePhone(raw) {
      const digits = raw.replace(/\D/g, "");
      // Accept 10 digits, or 11 digits starting with 0, or 12 digits starting with 91
      if (digits.length === 10 && /^[6-9]/.test(digits)) return digits;
      if (digits.length === 11 && digits.startsWith("0") && /^[6-9]/.test(digits.slice(1))) {
        return digits.slice(1);
      }
      if (digits.length === 12 && digits.startsWith("91") && /^[6-9]/.test(digits.slice(2))) {
        return digits.slice(2);
      }
      return null;
    }

    function validateAndBuildXeroxOrder() {
      if (formAlert) {
        formAlert.hidden = true;
        formAlert.textContent = "";
      }

      const errors = [];
      let firstInvalidTarget = null;

      // Validate Name
      const customerName = nameInput.value.trim();
      if (customerName.length < 2) {
        const msg = "Please enter your name (at least 2 characters).";
        setFieldError(nameInput, nameError, msg);
        errors.push(msg);
        firstInvalidTarget = firstInvalidTarget || nameInput;
      } else {
        setFieldError(nameInput, nameError, "");
      }

      // Validate Phone
      const rawPhone = phoneInput.value.trim();
      const validPhone = normalizeAndValidatePhone(rawPhone);
      if (!rawPhone) {
        const msg = "Please enter your phone number.";
        setFieldError(phoneInput, phoneError, msg);
        errors.push(msg);
        firstInvalidTarget = firstInvalidTarget || phoneInput;
      } else if (!validPhone) {
        const msg = "Please enter a valid 10-digit Indian mobile number (starting with 6–9).";
        setFieldError(phoneInput, phoneError, msg);
        errors.push(msg);
        firstInvalidTarget = firstInvalidTarget || phoneInput;
      } else {
        setFieldError(phoneInput, phoneError, "");
      }

      // Validate Copies
      const copyCountRaw = copyInput.value.trim();
      const copyCount = Number(copyCountRaw);
      if (!copyCountRaw || !Number.isInteger(copyCount) || copyCount < 1 || copyCount > 1000) {
        const msg = "Please enter a valid number of copies (1 to 1000).";
        setFieldError(copyInput, copyError, msg);
        errors.push(msg);
        firstInvalidTarget = firstInvalidTarget || copyInput;
      } else {
        setFieldError(copyInput, copyError, "");
      }

      // Validate Paper Size
      const paperSize = sizeSelect.value.trim();
      if (!paperSize) {
        const msg = "Please select a paper size.";
        setFieldError(sizeSelect, sizeError, msg);
        errors.push(msg);
        firstInvalidTarget = firstInvalidTarget || sizeSelect;
      } else {
        setFieldError(sizeSelect, sizeError, "");
      }

      // Validate Front Image (Required)
      if (!fileSlots.front.file) {
        const msg = "Please upload the front image of your document before sending.";
        setSlotError(fileSlots.front, msg);
        errors.push(msg);
        firstInvalidTarget = firstInvalidTarget || fileSlots.front.input;
      } else {
        setSlotError(fileSlots.front, "");
      }

      if (errors.length > 0) {
        if (formAlert) {
          formAlert.textContent = `Please fix ${errors.length} ${errors.length === 1 ? "issue" : "issues"} below before sending your Xerox request.`;
          formAlert.hidden = false;
        }
        if (successBox) successBox.hidden = true;
        if (firstInvalidTarget && typeof firstInvalidTarget.focus === "function") {
          firstInvalidTarget.focus();
        }
        return null;
      }

      const colorRadio = form.querySelector('input[name="printColor"]:checked');
      const printColor = colorRadio ? colorRadio.value : "Black & White";
      const instructions = instructionsInput.value.trim();
      const frontFile = fileSlots.front.file;
      const backFile = fileSlots.back.file;
      const frontName = frontFile.name;
      const backName = backFile ? backFile.name : "Not provided";

      const messageLines = [
        `Hello ${shopName}, I would like to place a Xerox Copy Order:`,
        "",
        `Customer Name: ${customerName}`,
        `Phone Number: ${rawPhone}`,
        `Copies: ${copyCount}`,
        `Paper Size: ${paperSize}`,
        `Print Type: ${printColor}`,
        `Instructions: ${instructions || "None"}`,
        `Front Image File: ${frontName}`,
        `Back Image File: ${backName}`,
        "",
        "(Attaching the selected image file(s) in this WhatsApp chat.)"
      ];

      const message = messageLines.join("\n");
      const files = backFile ? [frontFile, backFile] : [frontFile];

      return {
        message,
        waUrl: buildWhatsAppUrl(message),
        files,
        frontFile,
        backFile
      };
    }

    function createKeptFileRow(label, slot) {
      const li = document.createElement("li");
      li.className = "kept-file-item";

      const info = document.createElement("span");
      info.innerHTML = `<strong>${escapeHtml(label)}:</strong> ${escapeHtml(slot.file.name)} (${escapeHtml(formatBytes(slot.file.size))})`;
      li.appendChild(info);

      const actions = document.createElement("div");
      actions.className = "kept-file-actions";

      if (canCopyImages) {
        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "btn btn-small btn-outline";
        copyBtn.textContent = `Copy ${label}`;
        copyBtn.addEventListener("click", () => {
          copyImageFileToClipboard(slot.file, copyBtn, `Copy ${label}`);
        });
        actions.appendChild(copyBtn);
      }

      if (slot.objectUrl) {
        const downloadLink = document.createElement("a");
        downloadLink.className = "btn btn-small btn-outline";
        downloadLink.href = slot.objectUrl;
        downloadLink.download = slot.file.name;
        downloadLink.textContent = "Save / View";
        actions.appendChild(downloadLink);
      }

      li.appendChild(actions);
      return li;
    }

    function renderSuccessPanel(order) {
      if (mediaActionStatus) {
        mediaActionStatus.hidden = true;
        mediaActionStatus.textContent = "";
      }

      if (keptFilesList) {
        keptFilesList.innerHTML = "";
        keptFilesList.appendChild(createKeptFileRow("Front image", fileSlots.front));
        if (fileSlots.back.file) {
          keptFilesList.appendChild(createKeptFileRow("Back image", fileSlots.back));
        }
      }

      if (fallbackWaLink) {
        fallbackWaLink.href = order.waUrl;
      }
      if (successBox) {
        successBox.hidden = false;
      }
    }

    async function handleNativeShareWithMedia() {
      const order = validateAndBuildXeroxOrder();
      if (!order) return;

      renderSuccessPanel(order);

      try {
        if (!navigator.canShare || !navigator.canShare({ files: order.files })) {
          showMediaStatus(
            "Direct file sharing is not supported for these files on this browser. Please open WhatsApp Chat and use Copy Image or attach them manually."
          );
          return;
        }
        await navigator.share({
          files: order.files,
          title: `${shopName} — Xerox Copy Order`,
          text: order.message
        });
        showMediaStatus(
          `Share sheet opened with your ${order.files.length === 2 ? "front & back images" : "front image"} and order text. Choose WhatsApp and send to ${whatsappDisplay}.`
        );
      } catch (err) {
        if (err && err.name === "AbortError") {
          showMediaStatus(
            "Share cancelled. You can click Share Photos again, or use Open WhatsApp Chat + Copy Image below."
          );
          return;
        }
        showMediaStatus(
          "Could not open the device share sheet. Please use Open WhatsApp Chat and Copy Image (or attach the files in WhatsApp)."
        );
      }
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const order = validateAndBuildXeroxOrder();
      if (!order) return;

      renderSuccessPanel(order);

      // Open WhatsApp chat with prefilled order text
      window.open(order.waUrl, "_blank", "noopener,noreferrer");
    });

    if (shareFilesBtn) {
      shareFilesBtn.addEventListener("click", handleNativeShareWithMedia);
    }
    if (successShareBtn) {
      successShareBtn.addEventListener("click", handleNativeShareWithMedia);
    }
    if (copyShopNumberBtn) {
      copyShopNumberBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(whatsappDisplay);
          showMediaStatus(`Shop WhatsApp number (${whatsappDisplay}) copied!`);
        } catch (_err) {
          showMediaStatus(`Shop WhatsApp number: ${whatsappDisplay}`);
        }
      });
    }

    updateLiveSummary();
  }

  hydrateShopDetails();
  initNavigation();
  initServices();
  initXeroxOrderForm();
})();
