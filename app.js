const STICKERS = {
      bunny_piano: "images/bunny_piano.png",
      piano_heart: "images/piano_heart.png",
      piano_bow: "images/piano_bow.png",
      treble_notes: "images/treble_notes.png",
      beret: "images/beret.png",
      note_clip: "images/note_clip.png",
      piano_bag: "images/piano_bag.png",
      y2k_bunny_miffy: "images/y2k_bunny_miffy.png",
      y2k_chiikawa: "images/y2k_chiikawa.png",
      y2k_cat_plush: "images/y2k_cat_plush.png",
      y2k_teddy: "images/y2k_teddy.png",
      y2k_tv_heart: "images/y2k_tv_heart.png",
      y2k_cd: "images/y2k_cd.png",
      y2k_cassette: "images/y2k_cassette.png",
      y2k_ghost: "images/y2k_ghost.png",
      gb_bunny: "images/gb_bunny.png",
      gb_bow: "images/gb_bow.png",
      gb_star: "images/gb_star.png",
      gb_heart_tag: "images/gb_heart_tag.png",
      gb_hash: "images/gb_hash.png",
      gb_sparkle: "images/gb_sparkle.png"
    };

    
    const ICONS = {
      bunny: '<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11V5a2 2 0 1 1 4 0v5"/><path d="M13 10V4.5a2 2 0 1 1 4 0V11"/><path d="M6 15a6 6 0 1 1 12 0c0 3-2.5 5-6 5s-6-2-6-5Z"/><circle cx="10" cy="14.5" r="0.8" fill="currentColor" stroke="none"/><circle cx="14" cy="14.5" r="0.8" fill="currentColor" stroke="none"/><path d="M11 17l1 .8 1-.8"/></svg>',
      heart: '<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z"/></svg>',
      heartFill: '<svg class="svg-ic" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z"/></svg>',
      chat: '<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2Z"/></svg>',
      camera: '<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none"/></svg>',
      laptop: '<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 19h20"/></svg>',
      play: '<svg class="svg-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5v14l11-7Z"/></svg>',
      pause: '<svg class="svg-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
      music: '<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>'
    };

    const DEFAULT_PROFILE = {
      title: "angxx1.",
      handle: "@angxxl1",
      age: "⚞ 15-16 𓐆ᥩ⁞",
      pronouns: "she / her 𓏽𓏔。",
      centerBio: "ᣟ݂𓎐 ◍ 𓏺𖡻  🐇  ݂ ݃ 𓈒パ\n𓂂⃨◌݄𐀴𓏺͚ 𓈒ֵ۫   ˚@fxxscrp34˚  ̩̩̥𓈒ֺּׅ  ᕱ݂  ຼ",
      likes: "ꆬ་ ݂۫✿̲ ノ ჩu𝘨ᧉ̱ ꜱωᥱᥱt tοοt𝕣 🐰 ᩙᩙ ᣟᥥ⑅𓏼ᣟ݂\nֺ𓏽 ᧁᨡოꫀ ⑅۫ c𝕠𝚍ꫀ𝚒nꫀ ͜ꪒ⑅݂ꪒ ᣟ݂ꮚ",
      agreements: "୨゛agreements  ♡\n⑅ be nice\n⑅ just my lil space\n⑅ no drama pls",
      status1: "e𓈒 ݄✿ᣟ 𓐇 i miss my bf 𓈒ּ ㅠㅠ",
      status2: "᱖ ྀི༷ㅅ `͈ 𓏼 )ა Იᰍ ᣟ݂ ݂ 𓏫 ࿔ 𓎐𓈒 ♪ᣟ",
      avatarType: "sticker",
      avatarValue: "piano_heart",
      links: [
        { icon: "chat", label: "discord", url: "https://discord.gg/2vprgmJ3" },
        { icon: "camera", label: "ig · @1inferno0", url: "https://www.instagram.com/1inferno0?knvt=MWFkMGt2YTMyZjdtMw==" },
        { icon: "heart", label: "my bf · @fxxsc4p", url: "https://www.instagram.com/fxxsc4p?gwpx=dTJncGNxeGczcGZ2" },
        { icon: "laptop", label: "github · fxxsc4rp", url: "https://github.com/fxxsc4rp" }
      ]
    };

    const DEFAULT_ENTRIES = [
      {
        id: "d001",
        date: "26.12.2026",
        title: "diary 001",
        tag: "diary",
        mood: "first entry · lil bunnies",
        sticker: "bunny_piano",
        likes: 1,
        body: "wow i cant believe i actually made a website like this lol is this what they call a guestbook?\n\nits kinda fun tho, trying something new for once. nothing much happened today, ive just been thinking about how to promote my minecraft server. i literally opened it less than a week ago, its only been like 5 days since i started.\n\nanyway this is just my first entry and im honestly not that good at telling stories haha. see u tomorrow, my lil bunnies ♡"
      }
    ];



    function loadJSON(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) { return fallback; }
    }
    function saveJSON(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
    }

    let profile = loadJSON("angxx1_profile_v3", DEFAULT_PROFILE);
    let entries = loadJSON("angxx1_entries_v3", DEFAULT_ENTRIES);
    let likedIds = loadJSON("angxx1_liked_v3", []);
    let siteTheme = loadJSON("angxx1_theme_v1", "dark");
    let currentIndex = 0;
    let currentFilter = "all";
    let selectedSticker = "bunny_piano";
    let pendingAvatarType = profile.avatarType;
    let pendingAvatarValue = profile.avatarValue;

    function showToast(msg) {
      const t = document.getElementById("toast");
      t.textContent = msg;
      t.classList.add("show");
      clearTimeout(showToast._timer);
      showToast._timer = setTimeout(() => t.classList.remove("show"), 2200);
    }

    function escapeHtml(str) {
      return String(str).replace(/[&<>"']/g, m => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      }[m]));
    }

    function renderProfile() {
      document.getElementById("uiSiteTitle").textContent = profile.title;
      document.getElementById("uiSiteSub").innerHTML = `${ICONS.bunny} ˚ ${escapeHtml(profile.handle)} · my lil monochrome diary ⊹ ࣪ ˖`;
      document.getElementById("uiStatus1").innerHTML = `<span class="pill-dot"></span> ${escapeHtml(profile.status1)}`;
      document.getElementById("uiStatus2").textContent = profile.status2;
      document.getElementById("uiProfileHandle").textContent = profile.handle;
      document.getElementById("uiAge").textContent = profile.age;
      document.getElementById("uiPronouns").textContent = profile.pronouns;
      document.getElementById("uiCenterBio").textContent = profile.centerBio;
      document.getElementById("uiLikes").textContent = profile.likes;
      document.getElementById("uiAgreements").textContent = profile.agreements;

      const avatarImg = document.getElementById("uiAvatarImg");
      if (profile.avatarType === "upload" && profile.avatarValue) {
        avatarImg.src = profile.avatarValue;
        avatarImg.classList.add("photo-cover");
      } else {
        avatarImg.src = STICKERS[profile.avatarValue] || STICKERS.piano_heart;
        avatarImg.classList.remove("photo-cover");
      }

      const linksWrap = document.getElementById("uiLinksWrap");
      linksWrap.innerHTML = "";
      (profile.links || []).forEach(l => {
        const a = document.createElement("a");
        a.className = "link-chip font-typewriter";
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px;">${ICONS[l.icon] || ''}${escapeHtml(l.label)}</span><span>↗</span>`;
        linksWrap.appendChild(a);
      });
    }

    function updateHeaderStats() {
      const totalHearts = entries.reduce((sum, e) => sum + (e.likes || 0), 0);
      document.getElementById("headerStats").textContent = `${entries.length} ${entries.length === 1 ? "entry" : "entries"} · ${totalHearts} hearts`;
    }

    function renderDiary() {
      if (currentIndex >= entries.length) currentIndex = Math.max(0, entries.length - 1);
      const item = entries[currentIndex];
      const idxWrap = document.getElementById("entryIndex");
      idxWrap.innerHTML = "";
      entries.forEach((e, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "index-item" + (i === currentIndex ? " active" : "");
        btn.innerHTML = `<span class="idx-date">${escapeHtml(e.date)}</span><span class="idx-title">${ICONS.bunny} ${escapeHtml(e.title)}</span>`;
        btn.addEventListener("click", () => { currentIndex = i; renderDiary(); });
        idxWrap.appendChild(btn);
      });

      document.getElementById("entryDate").textContent = `entry no. ${String(entries.length - currentIndex).padStart(3, "0")} · ${item.date}`;
      document.getElementById("entryTitle").textContent = item.title;
      document.getElementById("entryMood").textContent = `#${item.tag} · ${item.mood || "diary"}`;
      document.getElementById("entryBody").textContent = item.body;
      document.getElementById("entrySticker").src = STICKERS[item.sticker] || STICKERS.bunny_piano;

      const isLiked = likedIds.includes(item.id);
      const likeBtn = document.getElementById("likeEntryBtn");
      likeBtn.classList.toggle("liked", isLiked);
      document.getElementById("likeHeartIcon").innerHTML = isLiked ? ICONS.heartFill : ICONS.heart;
      document.getElementById("likeCount").textContent = item.likes || 0;

      document.getElementById("pageCounter").textContent = `${currentIndex + 1} / ${entries.length}`;
      document.getElementById("prevPageBtn").disabled = currentIndex === 0;
      document.getElementById("nextPageBtn").disabled = currentIndex === entries.length - 1;
      updateHeaderStats();
    }

    function renderArchive() {
      const filtered = currentFilter === "all" ? entries : entries.filter(e => e.tag === currentFilter);
      document.getElementById("archiveCount").textContent = `${filtered.length} หน้า`;
      const grid = document.getElementById("archiveGrid");
      grid.innerHTML = "";
      filtered.forEach(e => {
        const realIdx = entries.findIndex(x => x.id === e.id);
        const card = document.createElement("button");
        card.type = "button";
        card.className = "archive-card";
        card.innerHTML = `
          <div class="archive-card-top">
            <div>
              <div class="font-typewriter" style="font-size:0.7rem;color:var(--ink-muted);">${escapeHtml(e.date)}</div>
              <div class="font-star" style="font-size:1.05rem;margin-top:2px;">${escapeHtml(e.title)}</div>
            </div>
            <img src="${STICKERS[e.sticker] || STICKERS.bunny_piano}" alt="" />
          </div>
          <p>${escapeHtml(e.body)}</p>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;font-size:0.72rem;color:var(--ink-soft);">
            <span class="mood-chip">#${escapeHtml(e.tag)}</span>
            <span style="display:inline-flex;align-items:center;gap:3px;">${ICONS.heartFill} ${e.likes || 0}</span>
          </div>
        `;
        card.addEventListener("click", () => {
          currentIndex = realIdx;
          switchTab("diary");
          renderDiary();
        });
        grid.appendChild(card);
      });
    }

    function switchTab(name) {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === name));
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === "tab-" + name));
      if (name === "home") renderHome();
      if (name === "gallery") renderGallery();
      if (name === "archive") renderArchive();
      if (name === "guestbook") ensureGiscusLoaded();
    }

    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("prevPageBtn").addEventListener("click", () => {
      if (currentIndex > 0) { currentIndex--; renderDiary(); }
    });
    document.getElementById("nextPageBtn").addEventListener("click", () => {
      if (currentIndex < entries.length - 1) { currentIndex++; renderDiary(); }
    });

    document.getElementById("likeEntryBtn").addEventListener("click", async () => {
      const item = entries[currentIndex];
      if (!item) return;
      const pos = likedIds.indexOf(item.id);
      let delta = 0;
      if (pos === -1) {
        likedIds.push(item.id);
        item.likes = Number(item.likes || 0) + 1;
        delta = 1;
        showToast("กดใจให้หน้านี้แล้ว");
      } else {
        likedIds.splice(pos, 1);
        item.likes = Math.max(0, Number(item.likes || 1) - 1);
        delta = -1;
      }
      saveJSON("angxx1_entries_v3", entries);
      saveJSON("angxx1_liked_v3", likedIds);
      renderDiary();
      if (guestbookApiUrl && delta !== 0) {
        try {
          await fetch(guestbookApiUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ action: "like_entry", id: item.id, delta })
          });
        } catch (e) {}
      }
    });

    function copyText(text, successMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
      } else fallbackCopy(text, successMsg);
    }
    function fallbackCopy(text, successMsg) {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); showToast(successMsg); } catch (e) { showToast("คัดลอกไม่สำเร็จ"); }
      ta.remove();
    }
    document.getElementById("copyEntryBtn").addEventListener("click", () => {
      const item = entries[currentIndex];
      copyText(JSON.stringify(item, null, 2), "คัดลอกโพสต์สำหรับวางในโค้ดแล้ว!");
    });

    document.querySelectorAll("#archiveFilters button").forEach(btn => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        document.querySelectorAll("#archiveFilters button").forEach(b => b.classList.toggle("btn-primary", b === btn));
        renderArchive();
      });
    });

    // Composer modal
    const composerModal = document.getElementById("composerModal");
    function renderStickerPicker(wrapId, currentVal, onSelect) {
      const wrap = document.getElementById(wrapId);
      wrap.innerHTML = "";
      Object.keys(STICKERS).forEach(key => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "sticker-opt" + (currentVal === key ? " selected" : "");
        b.innerHTML = `<img src="${STICKERS[key]}" alt="${key}" />`;
        b.addEventListener("click", () => onSelect(key));
        wrap.appendChild(b);
      });
    }
    document.getElementById("openComposerBtn").addEventListener("click", () => {
      ensureAdminField(document.getElementById("composerForm"), "composerAdminKey");
      const ck = document.getElementById("composerAdminKey");
      if (ck) ck.value = savedAdminKey;
      const now = new Date();
      document.getElementById("newDate").value = `${String(now.getDate()).padStart(2, "0")}.${String(now.getMonth() + 1).padStart(2, "0")}.${now.getFullYear()}`;
      const draw = () => renderStickerPicker("stickerPicker", selectedSticker, k => { selectedSticker = k; draw(); });
      draw();
      composerModal.classList.add("open");
    });
    const closeComposer = () => composerModal.classList.remove("open");
    document.getElementById("closeComposerBtn").addEventListener("click", closeComposer);
    document.getElementById("cancelComposerBtn").addEventListener("click", closeComposer);
    composerModal.addEventListener("click", e => { if (e.target === composerModal) closeComposer(); });

    document.getElementById("composerForm").addEventListener("submit", async e => {
      e.preventDefault();
      const date = document.getElementById("newDate").value.trim();
      const title = document.getElementById("newTitle").value.trim();
      const tag = document.getElementById("newTag").value;
      const body = document.getElementById("newBody").value.trim();
      if (!title || !body) return;
      const newEntry = {
        id: "e" + Date.now(),
        date,
        title,
        tag,
        mood: "new entry",
        sticker: selectedSticker,
        likes: 0,
        body
      };
      entries.unshift(newEntry);
      saveJSON("angxx1_entries_v3", entries);
      currentIndex = 0;
      e.target.reset();
      closeComposer();
      renderDiary();
      renderHome();
      if (guestbookApiUrl) {
        const keyInput = document.getElementById("composerAdminKey");
        const keyVal = keyInput ? keyInput.value.trim() : savedAdminKey;
        if (keyVal) { savedAdminKey = keyVal; saveJSON("angxx1_admin_key_v1", keyVal); }
        try {
          const resp = await fetch(guestbookApiUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ action: "add_entry", key: keyVal, ...newEntry })
          });
          const resJson = await resp.json().catch(() => ({ ok: true }));
          if (resJson && resJson.ok === false) {
            showToast("รหัสแอดมินไม่ถูกต้อง (บันทึกเฉพาะในเครื่องนี้เท่านั้น)");
          } else {
            showToast("บันทึกหน้าใหม่ขึ้น Google Sheets แล้ว!");
          }
        } catch (err) {
          showToast("บันทึกในเครื่องแล้ว (เชื่อมต่อชีตไม่สำเร็จ)");
        }
      } else {
        showToast("บันทึกหน้าใหม่แล้ว");
      }
    });

    // Profile / Bio Editor modal
    const profileModal = document.getElementById("profileModal");
    function drawAvatarPicker() {
      renderStickerPicker(
        "avatarStickerPicker",
        pendingAvatarType === "sticker" ? pendingAvatarValue : "",
        k => { pendingAvatarType = "sticker"; pendingAvatarValue = k; drawAvatarPicker(); }
      );
    }
    document.getElementById("openProfileBtn").addEventListener("click", () => {
      ensureAdminField(document.getElementById("profileForm"), "profileAdminKey");
      const pk = document.getElementById("profileAdminKey");
      if (pk) pk.value = savedAdminKey;
      document.getElementById("pTitle").value = profile.title;
      document.getElementById("pHandle").value = profile.handle;
      document.getElementById("pAge").value = profile.age;
      document.getElementById("pPronouns").value = profile.pronouns;
      document.getElementById("pCenterBio").value = profile.centerBio;
      document.getElementById("pLikes").value = profile.likes;
      document.getElementById("pAgreements").value = profile.agreements;
      document.getElementById("pStatus1").value = profile.status1;
      document.getElementById("pStatus2").value = profile.status2;
      pendingAvatarType = profile.avatarType;
      pendingAvatarValue = profile.avatarValue;
      drawAvatarPicker();
      profileModal.classList.add("open");
    });
    const closeProfile = () => profileModal.classList.remove("open");
    document.getElementById("closeProfileBtn").addEventListener("click", closeProfile);
    profileModal.addEventListener("click", e => { if (e.target === profileModal) closeProfile(); });

    document.getElementById("pAvatarFile").addEventListener("change", e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
          // ย่อขนาดรูปอัตโนมัติ (160x160 JPEG) เพื่อให้ไม่เกินลิมิต 50,000 ตัวอักษรของ Google Sheets
          const max = 160;
          const scale = Math.min(1, max / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          canvas.getContext("2d").drawImage(img, 0, 0, w, h);
          pendingAvatarType = "upload";
          pendingAvatarValue = canvas.toDataURL("image/jpeg", 0.72);
          drawAvatarPicker();
          showToast("ย่อและเลือกรูปโปรไฟล์แล้ว กดบันทึกได้เลย!");
        };
        img.onerror = () => showToast("อ่านไฟล์รูปไม่สำเร็จ");
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("profileForm").addEventListener("submit", async e => {
      e.preventDefault();
      profile = {
        ...profile,
        title: document.getElementById("pTitle").value.trim() || "angxx1.",
        handle: document.getElementById("pHandle").value.trim() || "@angxxl1",
        age: document.getElementById("pAge").value,
        pronouns: document.getElementById("pPronouns").value,
        centerBio: document.getElementById("pCenterBio").value,
        likes: document.getElementById("pLikes").value,
        agreements: document.getElementById("pAgreements").value,
        status1: document.getElementById("pStatus1").value,
        status2: document.getElementById("pStatus2").value,
        avatarType: pendingAvatarType,
        avatarValue: pendingAvatarValue
      };
      saveJSON("angxx1_profile_v3", profile);
      renderProfile();
      renderHome();
      closeProfile();
      if (guestbookApiUrl) {
        const keyInput = document.getElementById("profileAdminKey");
        const keyVal = keyInput ? keyInput.value.trim() : savedAdminKey;
        if (keyVal) { savedAdminKey = keyVal; saveJSON("angxx1_admin_key_v1", keyVal); }
        try {
          const resp = await fetch(guestbookApiUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ action: "update_profile", key: keyVal, profile })
          });
          const resJson = await resp.json().catch(() => ({ ok: true }));
          if (resJson && resJson.ok === false) {
            showToast("รหัสแอดมินไม่ถูกต้อง — แก้ไขเฉพาะในเครื่องนี้เท่านั้น");
          } else {
            showToast("ซิงค์โปรไฟล์ขึ้น Google Sheets ทุกเครื่องแล้ว!");
          }
        } catch (err) {
          showToast("อัปเดตในเครื่องแล้ว (เชื่อมต่อชีตไม่สำเร็จ)");
        }
      } else {
        showToast("อัปเดตโปรไฟล์และ bio แล้ว");
      }
    });

    document.getElementById("resetProfileBtn").addEventListener("click", () => {
      profile = JSON.parse(JSON.stringify(DEFAULT_PROFILE));
      saveJSON("angxx1_profile_v3", profile);
      renderProfile();
      closeProfile();
      showToast("รีเซ็ตโปรไฟล์กลับเป็นค่าเริ่มต้นแล้ว");
    });

    // Music player (loads & plays directly from YouTube / Spotify / SoundCloud / direct audio link)
    let activeAudio = null;
    let activeSongUrl = loadJSON("angxx1_song_url_v1", "");

    function parseYouTubeId(url) {
      const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
      return m ? m[1] : null;
    }
    function parseSpotifyEmbed(url) {
      const m = url.match(/open\.spotify\.com\/(?:intl-[a-z]{2}\/)?(track|album|playlist|episode)\/([a-zA-Z0-9]+)/);
      return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}` : null;
    }
    function isSoundCloudUrl(url) {
      return /^https?:\/\/(www\.)?soundcloud\.com\/.+/i.test(url);
    }
    function isDirectAudioUrl(url) {
      return /^https?:\/\/.+\.(mp3|wav|ogg|m4a|flac|aac)(\?.*)?$/i.test(url);
    }

    function resetMusicPlayer(showMsg) {
      if (activeAudio) {
        activeAudio.pause();
        activeAudio = null;
      }
      const wrap = document.getElementById("songEmbedWrap");
      wrap.classList.remove("active");
      wrap.innerHTML = "";
      document.getElementById("playToggleBtn").innerHTML = ICONS.play;
      document.getElementById("trackName").textContent = "no track loaded";
      document.getElementById("trackState").textContent = "วางลิงก์ YouTube / Spotify / SoundCloud / .mp3";
      document.getElementById("songLinkInput").value = "";
      activeSongUrl = "";
      saveJSON("angxx1_song_url_v1", "");
      if (showMsg) showToast("ล้างลิงก์เพลงแล้ว");
    }

    function loadSongFromUrl(raw, silent) {
      const url = (raw || "").trim();
      if (!url) {
        resetMusicPlayer(!silent);
        return;
      }
      if (activeAudio) {
        activeAudio.pause();
        activeAudio = null;
      }
      const wrap = document.getElementById("songEmbedWrap");
      const playBtn = document.getElementById("playToggleBtn");
      const trackName = document.getElementById("trackName");
      const trackState = document.getElementById("trackState");

      const ytId = parseYouTubeId(url);
      const spUrl = parseSpotifyEmbed(url);

      if (ytId) {
        wrap.innerHTML = `<iframe src="https://www.youtube.com/embed/${ytId}?rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="YouTube song player"></iframe>`;
        wrap.classList.add("active");
        playBtn.innerHTML = ICONS.play;
        trackName.textContent = "YouTube track";
        trackState.textContent = "กดเล่นในกล่องด้านล่างได้เลย";
        activeSongUrl = url;
        saveJSON("angxx1_song_url_v1", url);
        if (!silent) showToast("ดึงเพลงจาก YouTube แล้ว");
      } else if (spUrl) {
        wrap.innerHTML = `<iframe src="${spUrl}" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Spotify player"></iframe>`;
        wrap.classList.add("active");
        playBtn.innerHTML = ICONS.play;
        trackName.textContent = "Spotify track";
        trackState.textContent = "กดเล่นในกล่องด้านล่างได้เลย";
        activeSongUrl = url;
        saveJSON("angxx1_song_url_v1", url);
        if (!silent) showToast("ดึงเพลงจาก Spotify แล้ว");
      } else if (isSoundCloudUrl(url)) {
        const scEmbed = `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&color=%231a1a1a&auto_play=false&show_teaser=false`;
        wrap.innerHTML = `<iframe src="${scEmbed}" allow="autoplay" title="SoundCloud player"></iframe>`;
        wrap.classList.add("active");
        playBtn.innerHTML = ICONS.play;
        trackName.textContent = "SoundCloud track";
        trackState.textContent = "กดเล่นในกล่องด้านล่างได้เลย";
        activeSongUrl = url;
        saveJSON("angxx1_song_url_v1", url);
        if (!silent) showToast("ดึงเพลงจาก SoundCloud แล้ว");
      } else if (isDirectAudioUrl(url)) {
        wrap.innerHTML = `<audio id="linkedAudioEl" controls src="${escapeHtml(url)}"></audio>`;
        wrap.classList.add("active");
        activeAudio = document.getElementById("linkedAudioEl");
        activeAudio.addEventListener("play", () => {
          playBtn.innerHTML = ICONS.pause;
          trackState.textContent = "กำลังเล่นเพลงจากลิงก์";
        });
        activeAudio.addEventListener("pause", () => {
          playBtn.innerHTML = ICONS.play;
          trackState.textContent = "พักเพลงแล้ว";
        });
        trackName.textContent = url.split("/").pop().split("?")[0] || "audio link";
        trackState.textContent = "กดปุ่มเล่นเพื่อฟังเพลงได้เลย";
        activeSongUrl = url;
        saveJSON("angxx1_song_url_v1", url);
        if (!silent) showToast("ดึงไฟล์เสียงจากลิงก์แล้ว");
      } else {
        if (!silent) showToast("รองรับลิงก์ YouTube, Spotify, SoundCloud หรือ .mp3/.wav ครับ");
      }
    }

    document.getElementById("loadSongBtn").addEventListener("click", () => {
      loadSongFromUrl(document.getElementById("songLinkInput").value, false);
    });
    document.getElementById("songLinkInput").addEventListener("keydown", e => {
      if (e.key === "Enter") {
        e.preventDefault();
        loadSongFromUrl(e.target.value, false);
      }
    });
    document.getElementById("clearSongBtn").addEventListener("click", () => {
      resetMusicPlayer(true);
    });
    document.getElementById("playToggleBtn").addEventListener("click", () => {
      if (activeAudio) {
        if (activeAudio.paused) {
          activeAudio.play().catch(() => showToast("กดเล่นในแถบเสียงด้านล่างได้เลย"));
        } else {
          activeAudio.pause();
        }
        return;
      }
      const typed = document.getElementById("songLinkInput").value.trim();
      if (typed) {
        loadSongFromUrl(typed, false);
      } else if (activeSongUrl) {
        showToast("กดปุ่มเล่นในกล่องเพลงด้านล่างได้เลยครับ");
      } else {
        showToast("วางลิงก์เพลงก่อนแล้วกดเปิดครับ");
      }
    });

    // Settings & Theme switcher (Light / Dark) + Custom Guestbook (Google Sheets Apps Script API)
    // วางลิงก์ Web App จาก Google Apps Script ตรงนี้ก็ได้ หรือวางผ่านปุ่มตั้งค่าบนหน้าเว็บ
    const DEFAULT_GUESTBOOK_API_URL = "https://script.google.com/macros/s/AKfycbw6IJfDl1I9IjAb5LaOQeIrNy6_mB0d-zQQ4Wp7Y1eEPAe9-ccTgdYMm1rBh-3AZPI/exec";
    let guestbookApiUrl = loadJSON("angxx1_gb_api_url_v1", "") || DEFAULT_GUESTBOOK_API_URL;
    let savedAdminKey = loadJSON("angxx1_admin_key_v1", "");

    function ensureAdminField(formEl, inputId) {
      if (!formEl || document.getElementById(inputId)) return;
      const wrap = document.createElement("div");
      wrap.className = "field";
      wrap.innerHTML = `<label for="${inputId}">รหัสแอดมิน (เฉพาะเจ้าของเว็บ — ตรวจที่ Apps Script)</label><input id="${inputId}" type="password" autocomplete="off" placeholder="ใส่รหัสลับเพื่อบันทึกขึ้นเว็บจริง" />`;
      const actions = formEl.lastElementChild;
      formEl.insertBefore(wrap, actions);
    }
    let gbNotes = loadJSON("angxx1_gb_local_v1", []);
    let gbLikedIds = loadJSON("angxx1_gb_liked_v1", []);
    let gbSelectedSticker = "gb_bunny";
    const GB_AVATAR_KEYS = ["gb_bunny", "gb_bow", "gb_star", "gb_heart_tag", "gb_hash", "gb_sparkle"];

    function updateMetaTheme(t) {
      const m = document.getElementById("metaThemeColor");
      if (m) m.setAttribute("content", t === "dark" ? "#111111" : "#e9e9e9");
    }

    function applyTheme(theme, silent) {
      siteTheme = theme === "dark" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", siteTheme);
      updateMetaTheme(siteTheme);
      const lightBtn = document.getElementById("themeLightBtn");
      const darkBtn = document.getElementById("themeDarkBtn");
      if (lightBtn && darkBtn) {
        lightBtn.classList.toggle("btn-primary", siteTheme === "light");
        darkBtn.classList.toggle("btn-primary", siteTheme === "dark");
      }
      saveJSON("angxx1_theme_v1", siteTheme);
      if (!silent) showToast(siteTheme === "dark" ? "เปลี่ยนเป็นธีมดำแล้ว" : "เปลี่ยนเป็นธีมขาวแล้ว");
    }

    function renderGbStickerPicker() {
      const wrap = document.getElementById("gbStickerPicker");
      if (!wrap) return;
      wrap.innerHTML = "";
      GB_AVATAR_KEYS.forEach(key => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "sticker-opt" + (gbSelectedSticker === key ? " selected" : "");
        b.innerHTML = `<img src="${STICKERS[key]}" alt="${key}" />`;
        b.addEventListener("click", () => {
          gbSelectedSticker = key;
          renderGbStickerPicker();
        });
        wrap.appendChild(b);
      });
    }

    function updateGbBadge() {
      const badge = document.getElementById("gbSyncBadge");
      const pill = document.getElementById("gbCountPill");
      if (badge) {
        badge.textContent = guestbookApiUrl
          ? "connected · google sheets guestbook"
          : "local preview · ใส่ลิงก์ Google Sheets ในตั้งค่าเพื่อแชร์สาธารณะ";
      }
      if (pill) pill.textContent = `${gbNotes.length} ${gbNotes.length === 1 ? "note" : "notes"}`;
    }

    function renderGuestbookCards() {
      const wrap = document.getElementById("gbCardsWrap");
      if (!wrap) return;
      updateGbBadge();
      wrap.innerHTML = "";
      if (gbNotes.length === 0) {
        const empty = document.createElement("div");
        empty.className = "gb-empty-box";
        empty.innerHTML = `<img src="${STICKERS.gb_bunny}" alt="" style="height:64px;width:auto;opacity:0.9;" /><div>ยังไม่มีโน้ต แวะมาฝากข้อความคนแรกได้เลยนะ</div>`;
        wrap.appendChild(empty);
        return;
      }
      gbNotes.forEach(note => {
        const id = String(note.id || "");
        const isLiked = gbLikedIds.includes(id);
        const stKey = STICKERS[note.sticker] ? note.sticker : "gb_bunny";
        const card = document.createElement("div");
        card.className = "gb-pill-card";
        card.innerHTML = `
          <div class="gb-avatar-wrap">
            <div class="gb-avatar-ring"><img src="${STICKERS[stKey]}" alt="" /></div>
            <div class="gb-avatar-heart">${ICONS.heartFill}</div>
          </div>
          <div class="gb-pill-content">
            <div class="gb-pill-name">${escapeHtml(note.name || "anon")}</div>
            <p class="gb-pill-msg">${escapeHtml(note.msg || "")}</p>
          </div>
          <div class="gb-floating-pills">
            <span class="gb-mini-pill">${escapeHtml(note.date || "")}</span>
            <button class="gb-mini-pill${isLiked ? " liked" : ""}" type="button" data-gb-like="${escapeHtml(id)}">
              ${isLiked ? ICONS.heartFill : ICONS.heart}
              <span>${Number(note.likes || 0)}</span>
            </button>
          </div>
        `;
        const likeBtn = card.querySelector("[data-gb-like]");
        if (likeBtn) {
          likeBtn.addEventListener("click", () => handleGbLike(id));
        }
        wrap.appendChild(card);
      });
    }

    async function fetchGuestbookFromSheet() {
      if (!guestbookApiUrl) {
        renderGuestbookCards();
    fetchGuestbookFromSheet();
        return;
      }
      try {
        const res = await fetch(guestbookApiUrl);
        if (!res.ok) throw new Error("fetch failed");
        const data = await res.json();
        if (Array.isArray(data.notes)) {
          gbNotes = data.notes;
          saveJSON("angxx1_gb_local_v1", gbNotes);
        }
        if (Array.isArray(data.entries) && data.entries.length > 0) {
          entries = data.entries;
          saveJSON("angxx1_entries_v3", entries);
          renderDiary();
          renderHome();
        }
        if (data.profile && typeof data.profile === "object" && data.profile.handle) {
          profile = { ...profile, ...data.profile };
          saveJSON("angxx1_profile_v3", profile);
          renderProfile();
          renderHome();
        }
      } catch (e) {
        showToast("ดึงข้อมูลจาก Google Sheets ไม่สำเร็จ");
      }
      renderGuestbookCards();
    }

    async function handleGbLike(id) {
      const target = gbNotes.find(n => String(n.id) === id);
      if (!target) return;
      if (gbLikedIds.includes(id)) return;
      gbLikedIds.push(id);
      target.likes = Number(target.likes || 0) + 1;
      saveJSON("angxx1_gb_liked_v1", gbLikedIds);
      saveJSON("angxx1_gb_local_v1", gbNotes);
      renderGuestbookCards();
      if (guestbookApiUrl) {
        try {
          await fetch(guestbookApiUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ action: "like", id })
          });
        } catch (e) {}
      }
    }

    document.getElementById("gbCustomForm").addEventListener("submit", async e => {
      e.preventDefault();
      const name = document.getElementById("gbNameInput").value.trim();
      const msg = document.getElementById("gbMsgInput").value.trim();
      if (!name || !msg) return;
      const now = new Date();
      const dateStr = `${String(now.getDate()).padStart(2, "0")}.${String(now.getMonth() + 1).padStart(2, "0")}.${now.getFullYear()}`;
      const newNote = {
        id: "gb_" + Date.now(),
        name,
        msg,
        sticker: gbSelectedSticker,
        date: dateStr,
        likes: 0
      };
      const btn = document.getElementById("gbSubmitBtn");
      btn.disabled = true;
      btn.textContent = "กำลังส่ง...";
      if (guestbookApiUrl) {
        try {
          await fetch(guestbookApiUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ action: "add", ...newNote })
          });
          showToast("ส่งโน้ตขึ้น Google Sheets แล้ว!");
        } catch (err) {
          showToast("เชื่อมต่อ Google Sheets ไม่ได้ บันทึกไว้ในเครื่องชั่วคราว");
        }
      } else {
        showToast("บันทึกโน้ตในโหมดตัวอย่างแล้ว");
      }
      gbNotes.unshift(newNote);
      saveJSON("angxx1_gb_local_v1", gbNotes);
      e.target.reset();
      btn.disabled = false;
      btn.textContent = "ส่งโน้ตลงสมุดเยี่ยม";
      renderGuestbookCards();
    });

    function ensureGiscusLoaded() {
      renderGbStickerPicker();
      fetchGuestbookFromSheet();
    }

    const settingsModal = document.getElementById("settingsModal");
    document.getElementById("openSettingsBtn").addEventListener("click", () => {
      document.getElementById("gbApiUrlInput").value = guestbookApiUrl;
      settingsModal.classList.add("open");
    });
    document.getElementById("closeSettingsBtn").addEventListener("click", () => settingsModal.classList.remove("open"));
    settingsModal.addEventListener("click", e => { if (e.target === settingsModal) settingsModal.classList.remove("open"); });
    document.getElementById("themeLightBtn").addEventListener("click", () => applyTheme("light", false));
    document.getElementById("themeDarkBtn").addEventListener("click", () => applyTheme("dark", false));
    document.getElementById("saveGbApiBtn").addEventListener("click", () => {
      const val = document.getElementById("gbApiUrlInput").value.trim();
      guestbookApiUrl = val;
      saveJSON("angxx1_gb_api_url_v1", val);
      settingsModal.classList.remove("open");
      fetchGuestbookFromSheet();
      showToast(val ? "เชื่อม Google Sheets แล้ว!" : "ล้างลิงก์ Google Sheets แล้ว");
    });

// --- Home Overview & Photo Gallery ---
const DEFAULT_GALLERY = [
  { id: "ph1", src: "images/gallery_01.jpg", caption: "001 · monochrome", date: "27.12.2026" },
  { id: "ph2", src: "images/gallery_02.jpg", caption: "002 · dark vibe", date: "27.12.2026" },
  { id: "ph3", src: "images/gallery_03.jpg", caption: "003 · troll", date: "27.12.2026" },
  { id: "ph4", src: "images/gallery_04.jpg", caption: "004 · beanie", date: "27.12.2026" },
  { id: "ph5", src: "images/fav_jonggun.jpg", caption: "jonggun", date: "27.12.2026" }
];
let galleryPhotos = loadJSON("angxx1_gallery_v2", DEFAULT_GALLERY);
let pendingGalleryData = "";
let activeLightboxId = null;

function renderHome() {
  const hAvatar = document.getElementById("homeAvatarImg");
  if (hAvatar) {
    if (profile.avatarType === "upload" && profile.avatarValue) {
      hAvatar.src = profile.avatarValue;
      hAvatar.classList.add("photo-cover");
    } else {
      hAvatar.src = STICKERS[profile.avatarValue] || STICKERS.piano_heart;
      hAvatar.classList.remove("photo-cover");
    }
  }
  const hHandle = document.getElementById("homeHandle");
  if (hHandle) hHandle.textContent = profile.handle;
  const hMeta = document.getElementById("homeMeta");
  if (hMeta) hMeta.textContent = `${profile.age} · ${profile.pronouns}`;
  const hMood = document.getElementById("homeMoodText");
  if (hMood) hMood.textContent = `${profile.status1}
${profile.status2}`;
  const latest = entries[0];
  if (latest) {
    const ld = document.getElementById("homeLatestDate");
    const lt = document.getElementById("homeLatestTitle");
    const lb = document.getElementById("homeLatestBody");
    if (ld) ld.textContent = latest.date;
    if (lt) lt.textContent = latest.title;
    if (lb) lb.textContent = latest.body;
  }
}

document.querySelectorAll("[data-jump-tab]").forEach(btn => {
  btn.addEventListener("click", () => switchTab(btn.dataset.jumpTab));
});

function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  const pill = document.getElementById("galleryCountPill");
  if (!grid) return;
  if (pill) pill.textContent = `${galleryPhotos.length} ${galleryPhotos.length === 1 ? "photo" : "photos"}`;
  grid.innerHTML = "";
  if (galleryPhotos.length === 0) {
    const empty = document.createElement("div");
    empty.className = "gb-empty-box";
    empty.style.gridColumn = "1 / -1";
    empty.textContent = "ยังไม่มีรูปภาพ กดปุ่ม + เพิ่มรูปภาพ เพื่อเริ่มเก็บความทรงจำได้เลย";
    grid.appendChild(empty);
    return;
  }
  galleryPhotos.forEach(p => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "gallery-card";
    card.innerHTML = `
      <div class="gallery-thumb"><img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.caption)}" /></div>
      <div class="gallery-cap">${escapeHtml(p.caption)}</div>
      <div class="gallery-date font-typewriter">${escapeHtml(p.date || "")}</div>
    `;
    card.addEventListener("click", () => openLightbox(p.id));
    grid.appendChild(card);
  });
}

function openLightbox(id) {
  const p = galleryPhotos.find(x => x.id === id);
  if (!p) return;
  activeLightboxId = id;
  document.getElementById("lightboxImg").src = p.src;
  document.getElementById("lightboxCaption").textContent = p.caption;
  document.getElementById("lightboxDate").textContent = p.date || "";
  document.getElementById("lightboxModal").classList.add("open");
}
const lbModal = document.getElementById("lightboxModal");
document.getElementById("closeLightboxBtn").addEventListener("click", () => lbModal.classList.remove("open"));
lbModal.addEventListener("click", e => { if (e.target === lbModal) lbModal.classList.remove("open"); });
document.getElementById("deleteGalleryBtn").addEventListener("click", () => {
  if (!activeLightboxId) return;
  galleryPhotos = galleryPhotos.filter(x => x.id !== activeLightboxId);
  saveJSON("angxx1_gallery_v2", galleryPhotos);
  lbModal.classList.remove("open");
  renderGallery();
  showToast("ลบรูปภาพแล้ว");
});

const gModal = document.getElementById("galleryModal");
document.getElementById("openGalleryModalBtn").addEventListener("click", () => {
  pendingGalleryData = "";
  document.getElementById("galleryForm").reset();
  gModal.classList.add("open");
});
const closeGModal = () => gModal.classList.remove("open");
document.getElementById("closeGalleryModalBtn").addEventListener("click", closeGModal);
document.getElementById("cancelGalleryModalBtn").addEventListener("click", closeGModal);
gModal.addEventListener("click", e => { if (e.target === gModal) closeGModal(); });

document.getElementById("gPhotoFile").addEventListener("change", e => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => { pendingGalleryData = ev.target.result; };
  reader.readAsDataURL(file);
});

document.getElementById("galleryForm").addEventListener("submit", e => {
  e.preventDefault();
  const urlVal = document.getElementById("gPhotoUrl").value.trim();
  const cap = document.getElementById("gPhotoCaption").value.trim();
  const srcVal = pendingGalleryData || urlVal;
  if (!srcVal) { showToast("เลือกรูปหรือวางลิงก์รูปภาพก่อนครับ"); return; }
  const now = new Date();
  const dateStr = `${String(now.getDate()).padStart(2, "0")}.${String(now.getMonth() + 1).padStart(2, "0")}.${now.getFullYear()}`;
  galleryPhotos.unshift({ id: "ph" + Date.now(), src: srcVal, caption: cap || "photo", date: dateStr });
  saveJSON("angxx1_gallery_v2", galleryPhotos);
  closeGModal();
  renderGallery();
  showToast("เพิ่มรูปลงแกลเลอรีแล้ว!");
});

    // Init
    renderProfile();
    renderDiary();
    renderHome();
    renderGallery();
    applyTheme(siteTheme, true);
    renderGbStickerPicker();
    renderGuestbookCards();
    if (activeSongUrl) {
      document.getElementById("songLinkInput").value = activeSongUrl;
      loadSongFromUrl(activeSongUrl, true);
    }