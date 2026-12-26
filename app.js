(() => {
  "use strict";

  const ARCHIVE = {
    name: "MSOffice2010.zip",
    compressedBytes: 703060664,
    uncompressedBytes: 781592476,
    entries: 313,
    sha256: "FF0F53A7F86EFE8F848888D0345F625E7A9FA2DD21FDA3E7A80E68BE6FD228E3"
  };

  const I18N = {
    en: {
      brandSub: "Software Archive",
      kicker: "UPLOADED ARCHIVE · ZIP PACKAGE",
      lead: "Direct local download for your uploaded <code>MSOffice2010.zip</code> archive. Verify the SHA-256 checksum after downloading before extracting the setup folder.",
      downloadBtn: "Download ZIP",
      copyHash: "Copy SHA-256",
      copied: "Copied",
      copyBtn: "Copy",
      feedbackIdle: "Linked directly to ./MSOffice2010.zip — no duplicate copy needed.",
      feedbackStarted: "Download started — check your browser downloads bar (MSOffice2010.zip).",
      feedbackMissing: "MSOffice2010.zip was not found next to index.html. Keep both files in the same folder.",
      guideTitle: "Quick Setup Guide",
      guideMeta: "3 steps",
      step1Title: "Download the archive",
      step1Desc: "Click <strong>Download ZIP</strong> above to save <code>MSOffice2010.zip</code> (670.49 MB) to your computer. Keep this page open while the transfer finishes.",
      step2Title: "Verify file integrity (optional)",
      step2Desc: "Run this in Windows PowerShell inside your Downloads folder to confirm the hash matches:",
      step3Title: "Extract & run with your license",
      step3Desc: "Right-click <code>MSOffice2010.zip</code> → <strong>Extract All…</strong> (or use 7-Zip) to unpack the <code>Office2010/</code> folder (313 entries, 745.38 MB uncompressed). Use your own valid Microsoft license key to activate.",
      notesSummary: "Server mode, LAN sharing & hosting notes",
      notesP1: "<strong>Local server with resume support:</strong> Double-click <code>start-server.bat</code> in the <code>MM STORE</code> folder (or run <code>node server.mjs</code>) to launch the built-in Node server on <code>http://localhost:3000</code>. It supports HTTP Range requests (pause/resume) and prints a LAN link to download from other PCs on the same Wi-Fi.",
      notesP2: "<strong>Why the ZIP is not embedded in HTML:</strong> Embedding a 670.49 MB archive as base64 would bloat the page to ~900 MB and crash browsers. Linking directly to <code>./MSOffice2010.zip</code> keeps the site fast and lightweight.",
      notesP3: "<strong>Publishing online later:</strong> Standard free static hosts limit single-file sizes (e.g., GitHub Pages 100 MB). To host this online, upload the ZIP to large-file object storage (such as Cloudflare R2, AWS S3, or Google Drive) and replace the <code>href</code> on the Download button.",
      dossierTitle: "ARCHIVE DOSSIER",
      ratioCompressed: "Compressed ZIP",
      ratioSaved: "10.0% saved",
      specName: "Filename",
      specSize: "Download size",
      specUncomp: "Uncompressed",
      specEntries: "Contents",
      specEntriesVal: "313 entries · Office2010/",
      specModified: "Last modified",
      specFormat: "Format",
      specDelivery: "Delivery mode",
      verifiedLabel: "Computed",
      railFooter: "Direct file link inside <code>MM STORE/</code>. Requires a valid Microsoft Office 2010 license for activation.",
      footerTag: "Local Software Archive",
      pillReady: "MSOffice2010.zip ready",
      pillRange: "HTTP Server · Resume ready",
      pillMissing: "ZIP not found",
      modeFile: "Direct local file",
      modeHttp: "HTTP · Range resume",
      modeHttpBasic: "HTTP Server",
      rawSuffix: "raw"
    },
    hi: {
      brandSub: "Software Archive",
      kicker: "UPLOADED ARCHIVE · ZIP PACKAGE",
      lead: "Aapki upload ki hui <code>MSOffice2010.zip</code> file yahan direct download ke liye ready hai. Extract karne se pehle SHA-256 checksum zaroor match kar lein.",
      downloadBtn: "Download ZIP",
      copyHash: "SHA-256 Copy",
      copied: "Copied",
      copyBtn: "Copy",
      feedbackIdle: "Direct ./MSOffice2010.zip se linked hai — file duplicate nahi ki gayi.",
      feedbackStarted: "Download shuru ho gaya — browser ke Downloads bar mein dekhein (MSOffice2010.zip).",
      feedbackMissing: "MSOffice2010.zip index.html ke paas nahi mili. Dono files ek hi folder mein rakhein.",
      guideTitle: "Kaise Download & Extract Karein",
      guideMeta: "3 steps",
      step1Title: "ZIP file download karein",
      step1Desc: "Upar <strong>Download ZIP</strong> button par click karke <code>MSOffice2010.zip</code> (670.49 MB) save karein. Download complete hone tak browser band na karein.",
      step2Title: "File verify karein (optional)",
      step2Desc: "Downloads folder mein Windows PowerShell kholkar yeh command chalayein aur hash match karein:",
      step3Title: "Extract karein & license se activate karein",
      step3Desc: "<code>MSOffice2010.zip</code> par right-click karke <strong>Extract All…</strong> (ya 7-Zip) se <code>Office2010/</code> folder (313 files, 745.38 MB) nikaalein. Activation ke liye apni valid Microsoft license key use karein.",
      notesSummary: "Server mode, Wi-Fi sharing & online hosting jankari",
      notesP1: "<strong>Pause/Resume wala local server:</strong> <code>MM STORE</code> folder mein <code>start-server.bat</code> double-click karein (ya <code>node server.mjs</code> chalayein). <code>http://localhost:3000</code> khulega jo resume download aur same Wi-Fi par dusre PC se download support karta hai.",
      notesP2: "<strong>ZIP HTML ke andar embed kyun nahi hai:</strong> 670.49 MB ki file HTML mein base64 karne se page ~900 MB ka ho jata aur browser hang ho jata. Isliye direct <code>./MSOffice2010.zip</code> link diya hai.",
      notesP3: "<strong>Online live karne ke liye:</strong> GitHub Pages / Netlify jaise free hosts par 100 MB file limit hoti hai. Online host karne ke liye ZIP ko Google Drive, Cloudflare R2 ya S3 par upload karke Download button ka <code>href</code> badal dein.",
      dossierTitle: "FILE DETAILS",
      ratioCompressed: "Compressed ZIP",
      ratioSaved: "10.0% bachat",
      specName: "File ka naam",
      specSize: "Download size",
      specUncomp: "Extract ke baad",
      specEntries: "Andar ki files",
      specEntriesVal: "313 entries · Office2010/",
      specModified: "Last modified",
      specFormat: "Format",
      specDelivery: "Delivery mode",
      verifiedLabel: "Verified",
      railFooter: "<code>MM STORE/</code> folder ki direct file. Activation ke liye valid Microsoft Office 2010 license zaroori hai.",
      footerTag: "Local Software Archive",
      pillReady: "MSOffice2010.zip ready",
      pillRange: "HTTP Server · Resume ready",
      pillMissing: "ZIP nahi mili",
      modeFile: "Direct local file",
      modeHttp: "HTTP · Range resume",
      modeHttpBasic: "HTTP Server",
      rawSuffix: "extract"
    }
  };

  let currentLang = "en";
  let currentUnit = "mb";
  let serverStatus = "local"; // "local" | "range" | "http" | "missing"

  const el = {
    downloadBtn: document.getElementById("downloadBtn"),
    downloadSizeBadge: document.getElementById("downloadSizeBadge"),
    copyHashBtn: document.getElementById("copyHashBtn"),
    copyCmdBtn: document.getElementById("copyCmdBtn"),
    feedbackLine: document.getElementById("feedbackLine"),
    feedbackText: document.getElementById("feedbackText"),
    availabilityPill: document.getElementById("availabilityPill"),
    availabilityText: document.getElementById("availabilityText"),
    deliveryMode: document.getElementById("deliveryMode"),
    specSizeVal: document.getElementById("specSizeVal"),
    specUncompVal: document.getElementById("specUncompVal"),
    ratioCompVal: document.getElementById("ratioCompVal"),
    ratioUncompVal: document.getElementById("ratioUncompVal"),
    ratioSaved: document.getElementById("ratioSaved")
  };

  function formatBytes(bytes, unit) {
    if (unit === "gib") {
      return (bytes / (1024 ** 3)).toFixed(2) + " GiB";
    }
    if (unit === "bytes") {
      return bytes.toLocaleString("en-US") + " B";
    }
    return (bytes / (1024 ** 2)).toFixed(2) + " MB";
  }

  function updateSizes() {
    const dict = I18N[currentLang];
    const comp = formatBytes(ARCHIVE.compressedBytes, currentUnit);
    const uncomp = formatBytes(ARCHIVE.uncompressedBytes, currentUnit);
    el.downloadSizeBadge.textContent = comp;
    el.specSizeVal.textContent = comp;
    el.specUncompVal.textContent = uncomp;
    el.ratioCompVal.textContent = comp;
    el.ratioUncompVal.textContent = `${uncomp} ${dict.rawSuffix}`;
  }

  function updateStatusUI() {
    const dict = I18N[currentLang];
    el.availabilityPill.classList.remove("is-warning");

    if (serverStatus === "missing") {
      el.availabilityPill.classList.add("is-warning");
      el.availabilityText.textContent = dict.pillMissing;
      el.deliveryMode.textContent = dict.pillMissing;
      el.feedbackLine.classList.remove("is-active");
      el.feedbackLine.classList.add("is-warn");
      el.feedbackText.textContent = dict.feedbackMissing;
    } else if (serverStatus === "range") {
      el.availabilityText.textContent = dict.pillRange;
      el.deliveryMode.textContent = dict.modeHttp;
    } else if (serverStatus === "http") {
      el.availabilityText.textContent = dict.pillReady;
      el.deliveryMode.textContent = dict.modeHttpBasic;
    } else {
      el.availabilityText.textContent = dict.pillReady;
      el.deliveryMode.textContent = dict.modeFile;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang === "hi" ? "hi" : "en";

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        if (dict[key].includes("<")) {
          node.innerHTML = dict[key];
        } else {
          node.textContent = dict[key];
        }
      }
    });

    el.ratioSaved.textContent = dict.ratioSaved;
    if (!el.feedbackLine.classList.contains("is-active") && serverStatus !== "missing") {
      el.feedbackText.textContent = dict.feedbackIdle;
    }

    document.querySelectorAll("[data-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateSizes();
    updateStatusUI();
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    if (!ok) {
      throw new Error("Copy failed");
    }
  }

  function wireCopyButton(btn) {
    if (!btn) return;
    let timer = null;
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy") || "";
      try {
        await copyText(value);
        btn.classList.add("is-copied");
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          btn.classList.remove("is-copied");
        }, 1600);
      } catch {
        // Fallback: select the visible hash or command text if clipboard blocked
        const target = btn.id === "copyCmdBtn"
          ? document.getElementById("psCommand")
          : document.getElementById("sha256Value");
        if (target && window.getSelection) {
          const range = document.createRange();
          range.selectNodeContents(target);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
      }
    });
  }

  async function probeArchive() {
    if (location.protocol !== "http:" && location.protocol !== "https:") {
      serverStatus = "local";
      updateStatusUI();
      return;
    }

    try {
      const res = await fetch("./MSOffice2010.zip", { method: "HEAD" });
      if (!res.ok) {
        serverStatus = "missing";
      } else {
        const len = Number(res.headers.get("content-length"));
        if (Number.isFinite(len) && len > 0) {
          ARCHIVE.compressedBytes = len;
        }
        const acceptsRanges = (res.headers.get("accept-ranges") || "").toLowerCase().includes("bytes");
        serverStatus = acceptsRanges ? "range" : "http";
      }
    } catch {
      serverStatus = "http";
    }

    updateSizes();
    updateStatusUI();
  }

  document.querySelectorAll("[data-unit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentUnit = btn.getAttribute("data-unit") || "mb";
      document.querySelectorAll("[data-unit]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      updateSizes();
    });
  });

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang") || "en");
    });
  });

  wireCopyButton(el.copyHashBtn);
  wireCopyButton(el.copyCmdBtn);

  el.downloadBtn.addEventListener("click", () => {
    const dict = I18N[currentLang];
    el.feedbackLine.classList.remove("is-warn");
    el.feedbackLine.classList.add("is-active");
    el.feedbackText.textContent = dict.feedbackStarted;
  });

  updateSizes();
  probeArchive();
})();
