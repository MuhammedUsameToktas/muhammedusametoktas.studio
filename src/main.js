/**
 * MUT Console Interface Runtime
 * Muhammed Usame Toktaş — Game Designer & Indie Game Developer
 */
import './style.css';
import { audioManager } from './systems/audio-manager.js';
import { PROJECTS_DATA, CATEGORIES } from './data/projects.js';
import {
  DOTTOPUS_COMMUNITY,
  EVENTS_DATA,
  EVENT_CATEGORIES,
  EVENT_YEARS
} from './data/events.js';

// Boot & Intro Elements
const consoleIntro = document.getElementById('console_intro');
const consoleUi = document.getElementById('console_ui');

// Top Bar Elements
const tabIndicator = document.getElementById('tab_indicator');
const tabs = Array.from(document.querySelectorAll('.tab'));
const timeEl = document.getElementById('time');
const windowMuteBtn = document.getElementById('window_mute_btn');
const windowMuteLabel = document.getElementById('window_mute_label');
const l1Btn = document.querySelector('.l1_icon');
const r1Btn = document.querySelector('.r1_icon');
const profileBtn = document.getElementById('profileBtn');

// Home Carousel & Lower Overview Elements
const gamesSlider = document.getElementById('games_slider');
const gameBg = document.getElementById('game_bg');
const gamePlayTime = document.getElementById('game_play_time');
const gameName = document.getElementById('game_name');
const gameSummary = document.getElementById('game_summary');
const gameStartBtn = document.getElementById('game_start_button');
const actionDetailsBtn = document.getElementById('actionDetailsBtn');

// Projects Library Elements
const libraryFilters = document.getElementById('library_filters');
const storeCardsGrid = document.getElementById('store_cards_grid');

// Community & Dottopus Events Archive Elements
const communityCapabilities = document.getElementById('community_capabilities');
const communityLinksRow = document.getElementById('community_links_row');
const eventsYearFilters = document.getElementById('events_year_filters');
const eventsCategoryFilters = document.getElementById('events_category_filters');
const eventsArchiveGrid = document.getElementById('events_archive_grid');
const eventsCountBadge = document.getElementById('events_count_badge');

// Control Center Drawer Elements
const mutControlPanel = document.getElementById('mut_control_panel');
const panelBackdrop = document.getElementById('panel_backdrop');
const panelCloseBtn = document.getElementById('panel_close_btn');
const shortcutTiles = document.querySelectorAll('.shortcut_tile');
const panelSoundToggle = document.getElementById('panel_sound_toggle');
const panelVolumeSlider = document.getElementById('panel_volume_slider');
const panelMusicToggle = document.getElementById('panel_music_toggle');
const panelMusicVolumeSlider = document.getElementById('panel_music_volume_slider');
const panelReplayIntroBtn = document.getElementById('panel_replay_intro_btn');

// Cross-Section Navigation Buttons
const accountViewBioBtn = document.getElementById('account_view_bio_btn');
const aboutJumpConnectBtn = document.getElementById('about_jump_connect_btn');
const aboutOpenConceptBtn = document.getElementById('about_open_concept_btn');
const aboutOpenCommunityBtn = document.getElementById('about_open_community_btn');
const ctaHomeJumpBtn = document.getElementById('cta_home_jump_btn');
const ctaProjectsJumpBtn = document.getElementById('cta_projects_jump_btn');

// Who I Am Active Cinematic Camera Elements
const fgAboutContent = document.getElementById('fg_about');
const aboutCameraRig = document.getElementById('about_camera_rig');
const aboutBgPhoto = document.getElementById('about_bg_photo');
const aboutBgGlow = document.getElementById('about_bg_glow');
const cineChapterRail = document.getElementById('cine_chapter_rail');
const cineChapterDots = Array.from(document.querySelectorAll('.cine_dot'));
const cineActs = Array.from(document.querySelectorAll('.cine_act'));

// Project Details Modal Elements
const consoleProjectModal = document.getElementById('console_project_modal');
const modalBackdrop = document.getElementById('modal_backdrop');
const modalCloseBtn = document.getElementById('modal_close_btn');
const modalScrollable = document.getElementById('modal_scrollable');

// Full-Size Image Lightbox Elements
const imageLightbox = document.getElementById('image_lightbox');
const lightboxBackdrop = document.getElementById('lightbox_backdrop');
const lightboxCloseBtn = document.getElementById('lightbox_close_btn');
const lightboxImg = document.getElementById('lightbox_img');
const lightboxCaption = document.getElementById('lightbox_caption');
const lightboxCounter = document.getElementById('lightbox_counter');
const lightboxPrevBtn = document.getElementById('lightbox_prev_btn');
const lightboxNextBtn = document.getElementById('lightbox_next_btn');

// Lightbox State
let lightboxItems = [];
let lightboxIndex = 0;

// Application State
const HOME_PROJECTS = PROJECTS_DATA.filter((p) => p.showOnHome !== false);
let selectedProjectIndex = 0;
let currentTabIndex = 0;
let activeLibraryCategory = 'All';
let activeEventYear = 'All';
let activeEventCategory = 'All';
let introTimerA = null;
let introTimerB = null;
let introTimerC = null;

// =========================================================================
// 1. ICONIC AUTOMATIC OPENING ANIMATION & SOUND TRANSITION (ZERO CLICK GATE)
// =========================================================================
function initIntro(isReplay = false) {
  clearTimeout(introTimerA);
  clearTimeout(introTimerB);
  clearTimeout(introTimerC);

  // Immediately prepare the Home interface underneath the intro overlay
  if (consoleUi) {
    consoleUi.style.display = 'block';
    consoleUi.classList.remove('entering');
  }
  const homeTab = document.getElementById('tab_home_btn');
  currentTabIndex = 0;
  switchTabs('bg_home', 'fg_home', homeTab, false);

  if (!consoleIntro) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    consoleIntro.style.display = 'none';
    audioManager.startBackgroundMusic();
    return;
  }

  // Pause background music cleanly while intro plays
  if (isReplay) {
    audioManager.pauseBackgroundMusicForIntro();
    const logoNode = consoleIntro.querySelector('.initial_logo');
    if (logoNode) {
      const clone = logoNode.cloneNode(true);
      logoNode.replaceWith(clone);
    }
    const aperture = consoleIntro.querySelector('.intro_aperture');
    if (aperture) {
      const clone = aperture.cloneNode(true);
      aperture.replaceWith(clone);
    }
  }

  consoleIntro.style.display = 'flex';
  consoleIntro.classList.remove('leaving');
  document.body.classList.remove('is_booting');

  // Trigger opening startup sound immediately (arms cleanly if browser blocks cold autoplay)
  audioManager.playStartup();

  const soundHint = document.getElementById('intro_sound_hint');
  if (soundHint) {
    soundHint.classList.remove('visible');
    // Only display the quiet sound hint if the browser actually suspended autoplay
    setTimeout(() => {
      if (
        consoleIntro &&
        consoleIntro.style.display !== 'none' &&
        !consoleIntro.classList.contains('leaving') &&
        audioManager.isAutoplayBlocked() &&
        !audioManager.isMuted
      ) {
        soundHint.classList.add('visible');
      }
    }, 180);
  }

  // Show the full MUT emblem draw + sheen + creator typography, then sweep & dissolve into Home
  introTimerA = setTimeout(() => {
    if (soundHint) soundHint.classList.remove('visible');
    audioManager.cancelPendingStartup();
    document.body.classList.add('is_booting');
    consoleIntro.classList.add('leaving');

    if (consoleUi) {
      consoleUi.classList.add('entering');
    }

    introTimerB = setTimeout(() => {
      consoleIntro.style.display = 'none';
      consoleIntro.classList.remove('leaving');
      // Start looping background ambiance music right after intro finishes
      audioManager.startBackgroundMusic();
    }, 720);

    introTimerC = setTimeout(() => {
      document.body.classList.remove('is_booting');
      if (consoleUi) consoleUi.classList.remove('entering');
    }, 950);
  }, 1900);
}

// =========================================================================
// 2. REAL-TIME CLOCK
// =========================================================================
function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  if (timeEl) timeEl.textContent = `${hours}:${minutes}`;
}

function startClock() {
  updateClock();
  setInterval(updateClock, 1000);
}

// =========================================================================
// 3. TOP BAR TABS & PRECISION UNDERLINE INDICATOR
// =========================================================================
function positionTabIndicator(activeEl) {
  if (!tabIndicator || !activeEl) return;
  const inset = 14;
  const width = Math.max(24, activeEl.offsetWidth - inset * 2);
  const left = activeEl.offsetLeft + inset;
  tabIndicator.style.left = `${left}px`;
  tabIndicator.style.width = `${width}px`;
}

function switchTabs(bgId, fgId, tabEl, playSound = true) {
  if (playSound) audioManager.playSelect();

  document.querySelectorAll('.tab_content').forEach((el) => {
    el.style.display = 'none';
  });

  const bgEl = document.getElementById(bgId);
  const fgEl = document.getElementById(fgId);

  if (bgEl) bgEl.style.display = 'block';
  if (fgEl) fgEl.style.display = 'flex';

  tabs.forEach((t) => t.classList.remove('active'));
  if (tabEl) {
    tabEl.classList.add('active');
    const idx = tabs.indexOf(tabEl);
    if (idx !== -1) currentTabIndex = idx;
    requestAnimationFrame(() => positionTabIndicator(tabEl));
  }

  if (cineChapterRail) {
    const showRail = fgId === 'fg_about';
    cineChapterRail.classList.toggle('visible', showRail);
    cineChapterRail.setAttribute('aria-hidden', String(!showRail));
  }

  if (fgId === 'fg_about' && fgAboutContent) {
    fgAboutContent.scrollTop = 0;
    startAboutCamera();
  } else {
    stopAboutCamera();
  }
}

function navigateToTabById(tabId) {
  const target = document.getElementById(tabId);
  if (!target) return;
  switchTabs(target.dataset.bg, target.dataset.fg, target);
}

function initTabs() {
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      switchTabs(tab.dataset.bg, tab.dataset.fg, tab);
    });
  });

  if (l1Btn) {
    l1Btn.addEventListener('click', () => {
      const prevIdx = (currentTabIndex - 1 + tabs.length) % tabs.length;
      const target = tabs[prevIdx];
      if (target) switchTabs(target.dataset.bg, target.dataset.fg, target);
    });
  }

  if (r1Btn) {
    r1Btn.addEventListener('click', () => {
      const nextIdx = (currentTabIndex + 1) % tabs.length;
      const target = tabs[nextIdx];
      if (target) switchTabs(target.dataset.bg, target.dataset.fg, target);
    });
  }

  window.addEventListener('resize', () => {
    const active = tabs[currentTabIndex];
    if (active) positionTabIndicator(active);
  });
}

// =========================================================================
// 4. HOME CAROUSEL & ACTIVE PROJECT STAGE
// =========================================================================
function initCarousel() {
  if (!gamesSlider) return;
  gamesSlider.innerHTML = '';

  HOME_PROJECTS.forEach((project, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `game_card ${index === selectedProjectIndex ? 'is-custom-selected' : ''}`;
    card.setAttribute('aria-label', `${project.title} — ${project.subtitle}`);

    card.innerHTML = `
      <img src="${project.art}" alt="" class="tile_art_img" aria-hidden="true" />
      <div class="card_title_overlay">
        <span class="card_tag">${project.category}</span>
        <span class="card_name">${project.title}</span>
      </div>
    `;

    card.addEventListener('click', () => {
      if (selectedProjectIndex === index) {
        openProjectHub(project.id);
      } else {
        selectProject(index);
      }
    });

    gamesSlider.appendChild(card);
  });

  updateHomeStage(false);
}

function selectProject(index) {
  selectedProjectIndex = index;
  audioManager.playNavTick();

  const cards = gamesSlider.querySelectorAll('.game_card');
  let activeCard = null;
  cards.forEach((card, idx) => {
    const isSelected = idx === index;
    card.classList.toggle('is-custom-selected', isSelected);
    if (isSelected) activeCard = card;
  });

  // Scroll ONLY the carousel track internally — NEVER scroll the page itself
  const gamesList = gamesSlider.parentElement;
  if (activeCard && gamesList) {
    requestAnimationFrame(() => {
      const maxLeft = Math.max(0, gamesList.scrollWidth - gamesList.clientWidth);
      const desiredLeft = activeCard.offsetLeft - gamesList.clientWidth / 2 + activeCard.offsetWidth / 2;
      const clampedLeft = Math.max(0, Math.min(maxLeft, desiredLeft));
      gamesList.scrollTo({ left: clampedLeft, behavior: 'smooth' });
    });
  }

  updateHomeStage(true);
}

function updateHomeStage(animate = true) {
  const project = HOME_PROJECTS[selectedProjectIndex] || HOME_PROJECTS[0];
  if (!project) return;

  if (gameBg) {
    gameBg.style.backgroundImage = `url('${project.art}')`;
    gameBg.classList.remove('game_bg_anim');
    void gameBg.offsetWidth;
    gameBg.classList.add('game_bg_anim');
  }

  if (gamePlayTime) gamePlayTime.textContent = project.subtitle;
  if (gameName) gameName.textContent = project.title;
  if (gameSummary) gameSummary.textContent = project.shortDesc;

  if (animate && gameName) {
    const targets = [gamePlayTime, gameName, gameSummary];
    targets.forEach((el) => {
      if (!el) return;
      el.classList.remove('hero_animate');
      void el.offsetWidth;
      el.classList.add('hero_animate');
    });
  }
}

// =========================================================================
// 5. PROJECTS LIBRARY & CATEGORY FILTERS
// =========================================================================
function initLibrary() {
  if (libraryFilters) {
    libraryFilters.innerHTML = '';
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter_pill ${cat === activeLibraryCategory ? 'active' : ''}`;
      btn.textContent = cat;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(cat === activeLibraryCategory));

      btn.addEventListener('click', () => {
        activeLibraryCategory = cat;
        audioManager.playNavTick();
        libraryFilters.querySelectorAll('.filter_pill').forEach((p) => {
          const active = p.textContent === cat;
          p.classList.toggle('active', active);
          p.setAttribute('aria-selected', String(active));
        });
        renderLibraryGrid();
      });

      libraryFilters.appendChild(btn);
    });
  }

  renderLibraryGrid();
}

function renderLibraryGrid() {
  if (!storeCardsGrid) return;
  storeCardsGrid.innerHTML = '';

  const filtered =
    activeLibraryCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeLibraryCategory);

  filtered.forEach((project) => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'store_item_tile';
    tile.setAttribute('aria-label', `Open ${project.title}`);

    tile.innerHTML = `
      <img src="${project.art}" alt="" class="tile_art_img" aria-hidden="true" loading="lazy" />
      <span class="tile_status_chip">${project.status}</span>
      <div class="card_title_overlay">
        <span class="card_tag">${project.subtitle}</span>
        <span class="card_name">${project.title}</span>
      </div>
    `;

    tile.addEventListener('click', () => openProjectHub(project.id));
    storeCardsGrid.appendChild(tile);
  });
}

// =========================================================================
// 6. PROJECT DETAIL HUB MODAL
// =========================================================================
function openProjectHub(projectId) {
  const project = PROJECTS_DATA.find((p) => p.id === projectId) || PROJECTS_DATA[0];
  if (!consoleProjectModal || !modalScrollable) return;

  audioManager.playOpenHub();

  const highlightsHTML = project.highlights
    .map(
      (item) => `
      <div class="highlight_tile">
        <h4>${item.label}</h4>
        <p>${item.detail}</p>
      </div>
    `
    )
    .join('');

  const galleryItems =
    Array.isArray(project.gallery) && project.gallery.length > 0
      ? project.gallery
      : [{ src: project.art, caption: project.title }];

  const galleryHTML =
    galleryItems.length > 1
      ? `
      <div class="modal_gallery_section">
        <div class="modal_gallery_head">
          <span class="modal_gallery_label">Gallery (${galleryItems.length} works)</span>
          <span class="modal_gallery_hint">Click any image to view full size</span>
        </div>
        <div class="modal_gallery_strip">
          ${galleryItems
            .map(
              (img, idx) => `
              <button
                type="button"
                class="modal_thumb_btn ${idx === 0 ? 'active' : ''}"
                data-gallery-index="${idx}"
                data-gallery-src="${img.src}"
                data-gallery-caption="${img.caption}"
                title="Click to enlarge: ${img.caption}"
              >
                <img src="${img.src}" alt="${img.caption}" loading="lazy" />
                <span class="thumb_zoom_tag" aria-hidden="true">↗</span>
              </button>
            `
            )
            .join('')}
        </div>
      </div>
    `
      : '';

  modalScrollable.innerHTML = `
    <div class="project_modal_stage" id="project_modal_stage" role="button" tabindex="0" aria-label="View full-size image">
      <div class="event_modal_backdrop_blur" id="project_modal_blur" style="background-image: url('${galleryItems[0].src}')" aria-hidden="true"></div>
      <img src="${galleryItems[0].src}" alt="${galleryItems[0].caption}" class="project_modal_hero_img" id="project_modal_hero_img" />
      <span class="stage_zoom_pill">Click to enlarge ↗</span>
    </div>
    <div class="modal_body event_modal_body">
      <div>
        <span class="section_eyebrow">${project.category} · ${project.status}</span>
        <h2 class="modal_hero_title">${project.title}</h2>
        <p class="modal_hero_sub" id="modal_hero_caption">${galleryItems[0].caption || project.subtitle}</p>
      </div>

      <p class="modal_desc">${project.fullDesc}</p>

      <div class="modal_specs_grid">
        <div class="spec_item">
          <span class="k">Role &amp; Focus</span>
          <span class="v">${project.roles}</span>
        </div>
        <div class="spec_item">
          <span class="k">Format</span>
          <span class="v">${project.format}</span>
        </div>
        <div class="spec_item">
          <span class="k">Status</span>
          <span class="v">${project.status}</span>
        </div>
      </div>

      <div class="modal_highlights_grid">
        ${highlightsHTML}
      </div>

      ${galleryHTML}
    </div>
  `;

  let activeGalleryIdx = 0;
  const heroStage = modalScrollable.querySelector('#project_modal_stage');
  const heroImg = modalScrollable.querySelector('#project_modal_hero_img');
  const heroBlur = modalScrollable.querySelector('#project_modal_blur');
  const heroCaption = modalScrollable.querySelector('#modal_hero_caption');
  const thumbBtns = modalScrollable.querySelectorAll('.modal_thumb_btn');

  const setActivePreview = (idx) => {
    activeGalleryIdx = idx;
    const item = galleryItems[idx];
    if (!item) return;
    thumbBtns.forEach((b, bIdx) => b.classList.toggle('active', bIdx === idx));
    if (heroImg) {
      heroImg.src = item.src;
      heroImg.alt = item.caption;
    }
    if (heroBlur) heroBlur.style.backgroundImage = `url('${item.src}')`;
    if (heroCaption && item.caption) heroCaption.textContent = item.caption;
  };

  if (heroStage) {
    heroStage.addEventListener('click', () => openLightbox(galleryItems, activeGalleryIdx));
    heroStage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(galleryItems, activeGalleryIdx);
      }
    });
  }

  thumbBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.galleryIndex || '0', 10);
      setActivePreview(idx);
      openLightbox(galleryItems, idx);
    });
  });

  modalScrollable.scrollTop = 0;
  consoleProjectModal.classList.add('open');
  consoleProjectModal.setAttribute('aria-hidden', 'false');
}

// =========================================================================
// 6A. FULL-SIZE IMAGE LIGHTBOX VIEWER
// =========================================================================
function renderLightboxSlide() {
  const item = lightboxItems[lightboxIndex];
  if (!item || !lightboxImg) return;
  lightboxImg.src = item.src;
  lightboxImg.alt = item.caption || 'Full-size artwork';
  if (lightboxCaption) lightboxCaption.textContent = item.caption || '';
  if (lightboxCounter) lightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
  const hasMultiple = lightboxItems.length > 1;
  if (lightboxPrevBtn) lightboxPrevBtn.style.display = hasMultiple ? 'inline-flex' : 'none';
  if (lightboxNextBtn) lightboxNextBtn.style.display = hasMultiple ? 'inline-flex' : 'none';
}

function openLightbox(items, startIdx = 0) {
  if (!imageLightbox || !Array.isArray(items) || items.length === 0) return;
  lightboxItems = items;
  lightboxIndex = Math.max(0, Math.min(items.length - 1, startIdx));
  renderLightboxSlide();
  audioManager.playSelect();
  imageLightbox.classList.add('open');
  imageLightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  if (!imageLightbox || !imageLightbox.classList.contains('open')) return;
  imageLightbox.classList.remove('open');
  imageLightbox.setAttribute('aria-hidden', 'true');
  audioManager.playBack();
}

function stepLightbox(delta) {
  if (lightboxItems.length <= 1) return;
  lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
  audioManager.playNavTick();
  renderLightboxSlide();
}

function closeProjectHub() {
  if (!consoleProjectModal || !consoleProjectModal.classList.contains('open')) return;
  consoleProjectModal.classList.remove('open');
  consoleProjectModal.setAttribute('aria-hidden', 'true');
  audioManager.playBack();
}

// =========================================================================
// 6B. COMMUNITY & DOTTOPUS EVENTS ARCHIVE (24 ORGANIZED EVENTS)
// =========================================================================
function getFilteredEvents() {
  return EVENTS_DATA.filter((ev) => {
    const matchYear = activeEventYear === 'All' || ev.year === activeEventYear;
    const matchCategory = activeEventCategory === 'All' || ev.category === activeEventCategory;
    return matchYear && matchCategory;
  });
}

function getCommunityLinkIcon(label) {
  switch (label) {
    case 'LinkedIn':
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98zM3 9h4v12H3V9zm7 0h3.8v1.64h.05c.53-1 1.82-2.06 3.75-2.06 4.01 0 4.75 2.64 4.75 6.07V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-4V9z"/></svg>`;
    case 'Instagram':
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`;
    case 'itch.io':
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="11" rx="3"/><line x1="7.5" y1="12.5" x2="10.5" y2="12.5"/><line x1="9" y1="11" x2="9" y2="14"/><circle cx="15.5" cy="11.5" r="0.8" fill="currentColor"/><circle cx="17.2" cy="13.2" r="0.8" fill="currentColor"/></svg>`;
    case 'Global Game Jam':
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"/></svg>`;
    case 'Fiuby':
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5 12 3"/><circle cx="12" cy="12" r="2.5"/></svg>`;
    default:
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11 4.93"/><path d="M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 0 0 7.07 7.07L13 19.07"/></svg>`;
  }
}

function initEventsArchive() {
  // 1. Render Dottopus production capabilities
  if (communityCapabilities) {
    communityCapabilities.innerHTML = DOTTOPUS_COMMUNITY.capabilities
      .map((cap) => `<span class="capability_chip">${cap}</span>`)
      .join('');
  }

  // 2. Render all 6 verified Dottopus community links
  if (communityLinksRow) {
    communityLinksRow.innerHTML = DOTTOPUS_COMMUNITY.links
      .map(
        (item) => `
        <a
          href="${item.url}"
          target="_blank"
          rel="noopener noreferrer"
          class="community_link_pill"
          title="${item.label} — ${item.handle}"
        >
          <span class="c_link_icon">${getCommunityLinkIcon(item.label)}</span>
          <span class="c_link_label">${item.label}</span>
          <svg class="c_link_ext" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17L17 7"/><path d="M8 7h9v9"/>
          </svg>
        </a>
      `
      )
      .join('');
  }

  // 3. Year Filter Pills
  if (eventsYearFilters) {
    eventsYearFilters.innerHTML = '';
    EVENT_YEARS.forEach((year) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter_pill ${year === activeEventYear ? 'active' : ''}`;
      btn.textContent = year;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(year === activeEventYear));

      btn.addEventListener('click', () => {
        activeEventYear = year;
        audioManager.playNavTick();
        eventsYearFilters.querySelectorAll('.filter_pill').forEach((p) => {
          const active = p.textContent === year;
          p.classList.toggle('active', active);
          p.setAttribute('aria-selected', String(active));
        });
        renderEventsGrid();
      });

      eventsYearFilters.appendChild(btn);
    });
  }

  // 4. Category Filter Pills
  if (eventsCategoryFilters) {
    eventsCategoryFilters.innerHTML = '';
    EVENT_CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter_pill ${cat === activeEventCategory ? 'active' : ''}`;
      btn.textContent = cat;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(cat === activeEventCategory));

      btn.addEventListener('click', () => {
        activeEventCategory = cat;
        audioManager.playNavTick();
        eventsCategoryFilters.querySelectorAll('.filter_pill').forEach((p) => {
          const active = p.textContent === cat;
          p.classList.toggle('active', active);
          p.setAttribute('aria-selected', String(active));
        });
        renderEventsGrid();
      });

      eventsCategoryFilters.appendChild(btn);
    });
  }

  renderEventsGrid();
}

function renderEventsGrid() {
  if (!eventsArchiveGrid) return;
  const filtered = getFilteredEvents();

  if (eventsCountBadge) {
    const label = filtered.length === 1 ? 'event' : 'events';
    eventsCountBadge.textContent = `Showing ${filtered.length} of ${EVENTS_DATA.length} ${label}`;
  }

  eventsArchiveGrid.innerHTML = '';

  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'events_empty_state';
    empty.innerHTML = `
      <p>No archived events match <strong>${activeEventYear}</strong> and <strong>${activeEventCategory}</strong>.</p>
      <button type="button" class="ps5_secondary_pill compact" id="reset_events_filter_btn">Show All 24 Events</button>
    `;
    eventsArchiveGrid.appendChild(empty);

    const resetBtn = empty.querySelector('#reset_events_filter_btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeEventYear = 'All';
        activeEventCategory = 'All';
        audioManager.playNavTick();
        if (eventsYearFilters) {
          eventsYearFilters.querySelectorAll('.filter_pill').forEach((p) => {
            const active = p.textContent === 'All';
            p.classList.toggle('active', active);
            p.setAttribute('aria-selected', String(active));
          });
        }
        if (eventsCategoryFilters) {
          eventsCategoryFilters.querySelectorAll('.filter_pill').forEach((p) => {
            const active = p.textContent === 'All';
            p.classList.toggle('active', active);
            p.setAttribute('aria-selected', String(active));
          });
        }
        renderEventsGrid();
      });
    }
    return;
  }

  filtered.forEach((ev) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `event_poster_card ${ev.landscape ? 'is_landscape' : ''}`;
    card.setAttribute('aria-label', `${ev.title} (${ev.year}) — Open event details`);

    card.innerHTML = `
      <div class="event_poster_media">
        <div class="event_poster_blur" style="background-image: url('${ev.poster}')" aria-hidden="true"></div>
        <img
          src="${ev.poster}"
          alt="${ev.title} poster"
          class="event_poster_img"
          loading="lazy"
          decoding="async"
        />
        <div class="event_poster_badges">
          <span class="event_badge_year">${ev.year}</span>
          <span class="event_badge_cat">${ev.categoryLabel}</span>
        </div>
      </div>
      <div class="event_card_body">
        <h3 class="event_card_title">${ev.title}</h3>
        <p class="event_card_caption">${ev.caption}</p>
        <div class="event_card_footer">
          <span class="event_card_date">${ev.dateDisplay}</span>
          <span class="event_card_more">Details →</span>
        </div>
      </div>
    `;

    card.addEventListener('click', () => openEventModal(ev.id));
    eventsArchiveGrid.appendChild(card);
  });
}

function openEventModal(eventId) {
  const filtered = getFilteredEvents();
  const list = filtered.some((e) => e.id === eventId) ? filtered : EVENTS_DATA;
  const idx = list.findIndex((e) => e.id === eventId);
  const ev = list[idx] || EVENTS_DATA[0];
  if (!consoleProjectModal || !modalScrollable || !ev) return;

  audioManager.playOpenHub();

  const prevEvent = list.length > 1 ? list[(idx - 1 + list.length) % list.length] : null;
  const nextEvent = list.length > 1 ? list[(idx + 1) % list.length] : null;

  const highlightsHTML =
    Array.isArray(ev.highlights) && ev.highlights.length > 0
      ? `
      <div class="modal_highlights_grid">
        ${ev.highlights
          .map(
            (item) => `
            <div class="highlight_tile">
              <h4>${item.label}</h4>
              <p>${item.detail}</p>
            </div>
          `
          )
          .join('')}
      </div>
    `
      : '';

  const galleryHTML =
    Array.isArray(ev.gallery) && ev.gallery.length > 0
      ? `
      <div class="modal_gallery_section">
        <span class="modal_gallery_label">Event Photographs (${ev.gallery.length})</span>
        <div class="modal_gallery_strip">
          ${ev.gallery
            .map(
              (img) => `
              <div class="modal_thumb_btn">
                <img src="${img.src}" alt="${img.caption || ev.title}" />
              </div>
            `
            )
            .join('')}
        </div>
      </div>
    `
      : '';

  const dateStatusNote = !ev.dateConfirmed
    ? `<span class="spec_note">Exact date marked for archive confirmation</span>`
    : '';

  modalScrollable.innerHTML = `
    <div class="event_modal_stage is_clickable_stage" id="event_modal_stage" role="button" tabindex="0" aria-label="View full-size event poster">
      <div class="event_modal_backdrop_blur" style="background-image: url('${ev.poster}')" aria-hidden="true"></div>
      <img src="${ev.poster}" alt="${ev.title} poster" class="event_modal_poster_full" />
      <span class="stage_zoom_pill">Click poster to enlarge ↗</span>
    </div>

    <div class="modal_body event_modal_body">
      <div>
        <span class="section_eyebrow">${ev.categoryLabel} · ${ev.year} · Dottopus Archive</span>
        <h2 class="modal_hero_title">${ev.title}</h2>
        <p class="modal_hero_sub">“${ev.caption}”</p>
      </div>

      <p class="modal_desc">${ev.description}</p>

      <div class="modal_specs_grid">
        <div class="spec_item">
          <span class="k">My Role</span>
          <span class="v">${ev.role}</span>
        </div>
        <div class="spec_item">
          <span class="k">Date</span>
          <span class="v">${ev.dateDisplay}</span>
          ${dateStatusNote}
        </div>
        <div class="spec_item">
          <span class="k">Organization</span>
          <span class="v">Dottopus · İstinye University</span>
        </div>
      </div>

      ${highlightsHTML}
      ${galleryHTML}

      ${
        prevEvent && nextEvent
          ? `
        <div class="event_modal_nav">
          <button type="button" class="ps5_secondary_pill compact" id="event_modal_prev_btn">
            ← ${prevEvent.title}
          </button>
          <span class="event_modal_counter">${idx + 1} / ${list.length}</span>
          <button type="button" class="ps5_secondary_pill compact" id="event_modal_next_btn">
            ${nextEvent.title} →
          </button>
        </div>
      `
          : ''
      }
    </div>
  `;

  const eventStage = modalScrollable.querySelector('#event_modal_stage');
  if (eventStage) {
    const posterItems = [{ src: ev.poster, caption: `${ev.title} (${ev.year})` }];
    eventStage.addEventListener('click', () => openLightbox(posterItems, 0));
    eventStage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(posterItems, 0);
      }
    });
  }

  const prevBtn = modalScrollable.querySelector('#event_modal_prev_btn');
  const nextBtn = modalScrollable.querySelector('#event_modal_next_btn');
  if (prevBtn && prevEvent) {
    prevBtn.addEventListener('click', () => openEventModal(prevEvent.id));
  }
  if (nextBtn && nextEvent) {
    nextBtn.addEventListener('click', () => openEventModal(nextEvent.id));
  }

  modalScrollable.scrollTop = 0;
  consoleProjectModal.classList.add('open');
  consoleProjectModal.setAttribute('aria-hidden', 'false');
}

// =========================================================================
// 7. MUT CONTROL CENTER & QUICK MENU PANEL
// =========================================================================
function openMutControlPanel() {
  if (!mutControlPanel) return;
  mutControlPanel.classList.add('open');
  mutControlPanel.setAttribute('aria-hidden', 'false');
  audioManager.playOpenHub();
}

function closeMutControlPanel() {
  if (!mutControlPanel || !mutControlPanel.classList.contains('open')) return;
  mutControlPanel.classList.remove('open');
  mutControlPanel.setAttribute('aria-hidden', 'true');
  audioManager.playBack();
}

function toggleMutControlPanel() {
  if (!mutControlPanel) return;
  if (mutControlPanel.classList.contains('open')) {
    closeMutControlPanel();
  } else {
    openMutControlPanel();
  }
}

function initControlPanel() {
  if (profileBtn) {
    profileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMutControlPanel();
    });
  }

  if (panelCloseBtn) panelCloseBtn.addEventListener('click', closeMutControlPanel);
  if (panelBackdrop) panelBackdrop.addEventListener('click', closeMutControlPanel);

  shortcutTiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      const targetTabId = tile.dataset.nav;
      closeMutControlPanel();
      navigateToTabById(targetTabId);
    });
  });

  const syncAudioUi = () => {
    if (panelSoundToggle) panelSoundToggle.classList.toggle('active', !audioManager.isMuted);
    if (panelVolumeSlider) panelVolumeSlider.value = String(Math.round(audioManager.volume * 100));
    if (panelMusicToggle) panelMusicToggle.classList.toggle('active', audioManager.musicEnabled && !audioManager.isMuted);
    if (panelMusicVolumeSlider) panelMusicVolumeSlider.value = String(Math.round(audioManager.musicVolume * 100));

    if (windowMuteBtn) {
      windowMuteBtn.classList.toggle('is_muted', audioManager.isMuted);
      windowMuteBtn.setAttribute('aria-pressed', String(audioManager.isMuted));
      windowMuteBtn.setAttribute(
        'aria-label',
        audioManager.isMuted ? 'Unmute sound and background music' : 'Mute sound and background music'
      );
    }
    if (windowMuteLabel) {
      windowMuteLabel.textContent = audioManager.isMuted ? 'Muted' : 'Sound On';
    }
  };

  syncAudioUi();
  audioManager.subscribe(syncAudioUi);

  if (windowMuteBtn) {
    windowMuteBtn.addEventListener('click', () => {
      audioManager.unlock();
      audioManager.toggleMute();
    });
  }

  if (panelSoundToggle) {
    panelSoundToggle.addEventListener('click', () => {
      audioManager.unlock();
      audioManager.toggleMute();
    });
  }

  if (panelVolumeSlider) {
    panelVolumeSlider.addEventListener('input', (e) => {
      audioManager.unlock();
      audioManager.setVolume(parseFloat(e.target.value) / 100);
    });
  }

  if (panelMusicToggle) {
    panelMusicToggle.addEventListener('click', () => {
      audioManager.unlock();
      if (audioManager.isMuted) {
        audioManager.toggleMute();
        if (!audioManager.musicEnabled) audioManager.toggleMusic();
      } else {
        audioManager.toggleMusic();
      }
    });
  }

  if (panelMusicVolumeSlider) {
    panelMusicVolumeSlider.addEventListener('input', (e) => {
      audioManager.unlock();
      audioManager.setMusicVolume(parseFloat(e.target.value) / 100);
    });
  }

  if (panelReplayIntroBtn) {
    panelReplayIntroBtn.addEventListener('click', () => {
      closeMutControlPanel();
      initIntro(true);
    });
  }
}

// =========================================================================
// 8. ACTIVE CINEMATIC 3D / 2.5D / 2D PARALLAX CAMERA FOR "WHO I AM"
//    Uses static pre-measured layout coordinates to guarantee zero bottom-edge
//    scroll feedback or rubber-band glitches.
// =========================================================================
const cameraState = {
  rafId: null,
  isRunning: false,
  targetScroll: 0,
  smoothScroll: 0,
  targetMouseX: 0,
  targetMouseY: 0,
  smoothMouseX: 0,
  smoothMouseY: 0,
  layers: [],
  actCenters: [],
  maxScroll: 1,
  reducedMotion: false
};

function getStaticOffsetTop(el, container) {
  let top = 0;
  let node = el;
  while (node && node !== container) {
    top += node.offsetTop;
    node = node.offsetParent;
  }
  return top;
}

function measureCameraLayout() {
  if (!fgAboutContent || !aboutCameraRig) return;

  // Temporarily neutralize stage & layer transforms for exact static measurement
  aboutCameraRig.style.transform = 'none';
  if (cameraState.visualStages) {
    cameraState.visualStages.forEach((stage) => {
      stage.style.transform = 'none';
    });
  }
  cameraState.layers.forEach((item) => {
    item.el.style.transform = 'none';
  });

  cameraState.maxScroll = Math.max(1, fgAboutContent.scrollHeight - fgAboutContent.clientHeight);

  cameraState.layers.forEach((item) => {
    const top = getStaticOffsetTop(item.el, fgAboutContent);
    item.staticCenterY = top + item.el.offsetHeight * 0.5;
  });

  cameraState.actCenters = cineActs.map((act) => {
    const top = getStaticOffsetTop(act, fgAboutContent);
    return top + act.offsetHeight * 0.35;
  });
}

function updateActiveChapterDot(scrollY) {
  if (!fgAboutContent || cameraState.actCenters.length === 0 || cineChapterDots.length === 0) return;

  const viewportFocus = scrollY + fgAboutContent.clientHeight * 0.42;
  let activeIdx = 0;
  let minDist = Infinity;

  cameraState.actCenters.forEach((actY, idx) => {
    const dist = Math.abs(actY - viewportFocus);
    if (dist < minDist) {
      minDist = dist;
      activeIdx = idx;
    }
  });

  cineChapterDots.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === activeIdx);
  });
}

function renderCameraFrame() {
  if (!cameraState.isRunning || !fgAboutContent || !aboutCameraRig) return;

  const maxScroll = cameraState.maxScroll;
  const rawScroll = fgAboutContent.scrollTop;
  // Strictly clamp targetScroll to [0, maxScroll] to ignore trackpad overscroll bounce
  cameraState.targetScroll = Math.max(0, Math.min(maxScroll, rawScroll));

  // Smooth inertial damping (cinema gimbal feel)
  cameraState.smoothScroll += (cameraState.targetScroll - cameraState.smoothScroll) * 0.13;
  cameraState.smoothScroll = Math.max(0, Math.min(maxScroll, cameraState.smoothScroll));
  cameraState.smoothMouseX += (cameraState.targetMouseX - cameraState.smoothMouseX) * 0.065;
  cameraState.smoothMouseY += (cameraState.targetMouseY - cameraState.smoothMouseY) * 0.065;

  const scrollTop = cameraState.smoothScroll;
  const progress = maxScroll > 0 ? scrollTop / maxScroll : 0;
  const velocity = Math.max(-1, Math.min(1, (cameraState.targetScroll - cameraState.smoothScroll) / 280));

  // Smoothly dampen 3D rig tilt near the very bottom so the ending never jitters
  const bottomDamp = Math.min(1, Math.max(0, (maxScroll - scrollTop) / 280));
  const mx = cameraState.smoothMouseX;
  const my = cameraState.smoothMouseY;

  // 1. Cinema Backdrop Dolly & Pan (Sci-Fi 3D Environment Horizon)
  if (aboutBgPhoto) {
    const bgScale = 1.08 + progress * 0.14;
    const bgPanX = -progress * 44 - mx * 18;
    const bgPanY = -progress * 68 - my * 14;
    aboutBgPhoto.style.transform = `translate3d(${bgPanX.toFixed(1)}px, ${bgPanY.toFixed(1)}px, 0) scale(${bgScale.toFixed(3)})`;
  }

  if (aboutBgGlow) {
    const glowX = -progress * 140 + mx * 40;
    const glowY = progress * 160 + my * 30;
    aboutBgGlow.style.transform = `translate3d(${glowX.toFixed(1)}px, ${glowY.toFixed(1)}px, 0)`;
  }

  // 2. Keep master rig flat in 2D hit-test space so ALL buttons & PDF links stay 100% clickable,
  //    and apply dramatic 3D gimbal tilt directly to visual diorama stages + layers!
  aboutCameraRig.style.transform = 'none';

  const stagePitchX = (Math.sin(progress * Math.PI * 2.5) * 2.2 - velocity * 3.0 - my * 2.4) * bottomDamp;
  const stageYawY = (Math.sin(progress * Math.PI * 2) * 2.0 + mx * 3.2) * (0.35 + 0.65 * bottomDamp);

  if (cameraState.visualStages) {
    cameraState.visualStages.forEach((stage) => {
      stage.style.transform = `rotateX(${stagePitchX.toFixed(2)}deg) rotateY(${stageYawY.toFixed(2)}deg)`;
    });
  }

  // 3. Per-Layer 3D / 2.5D / 2D Multi-Plane Parallax (Pure Static-Layout Math)
  const vh = fgAboutContent.clientHeight || window.innerHeight;
  const centerY = scrollTop + vh * 0.5;

  cameraState.layers.forEach((item) => {
    const rel = Math.max(-1.15, Math.min(1.15, (item.staticCenterY - centerY) / vh));

    const y = rel * item.speedY * 300 + my * (item.z * 0.12);
    const x = rel * item.speedX + mx * (item.z * 0.2);
    const rx = rel * item.rotX - my * (item.rotX !== 0 ? 3.2 : 0.7);
    const ry = rel * item.rotY + mx * (item.rotY !== 0 ? 4.2 : 0.9);

    item.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${item.z}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  });

  updateActiveChapterDot(scrollTop);

  cameraState.rafId = requestAnimationFrame(renderCameraFrame);
}

function startAboutCamera() {
  if (!fgAboutContent || !aboutCameraRig) return;

  requestAnimationFrame(() => {
    measureCameraLayout();
    cameraState.targetScroll = Math.max(0, Math.min(cameraState.maxScroll, fgAboutContent.scrollTop));
    cameraState.smoothScroll = cameraState.targetScroll;
    updateActiveChapterDot(cameraState.smoothScroll);

    if (cameraState.reducedMotion) return;
    if (!cameraState.isRunning) {
      cameraState.isRunning = true;
      cameraState.rafId = requestAnimationFrame(renderCameraFrame);
    }
  });
}

function stopAboutCamera() {
  cameraState.isRunning = false;
  if (cameraState.rafId) {
    cancelAnimationFrame(cameraState.rafId);
    cameraState.rafId = null;
  }
}

function initCinematicAboutCamera() {
  if (!fgAboutContent || !aboutCameraRig) return;

  cameraState.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Cache all 3D visual diorama stages + 3D / 2.5D / 2D parallax layers
  cameraState.visualStages = Array.from(
    fgAboutContent.querySelectorAll('.portrait_stage_3d, .dim_stage_visuals')
  );
  cameraState.layers = Array.from(fgAboutContent.querySelectorAll('[data-cam-layer]')).map((el) => ({
    el,
    speedY: parseFloat(el.dataset.speedY || '0'),
    speedX: parseFloat(el.dataset.speedX || '0'),
    rotX: parseFloat(el.dataset.rotX || '0'),
    rotY: parseFloat(el.dataset.rotY || '0'),
    z: parseFloat(el.dataset.z || '0'),
    staticCenterY: 0
  }));

  // Re-measure static layout cleanly on window resize
  window.addEventListener(
    'resize',
    () => {
      if (currentTabIndex === 1) measureCameraLayout();
    },
    { passive: true }
  );

  // Track subtle pointer gaze for live active camera feel
  window.addEventListener(
    'pointermove',
    (e) => {
      if (!cameraState.isRunning) return;
      cameraState.targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      cameraState.targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  // Also update active dot on scroll when reduced-motion is enabled
  fgAboutContent.addEventListener(
    'scroll',
    () => {
      if (cameraState.reducedMotion) updateActiveChapterDot(fgAboutContent.scrollTop);
    },
    { passive: true }
  );

  // Interactive Chapter Rail Navigation
  cineChapterDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const actEl = document.getElementById(dot.dataset.act);
      if (actEl) {
        audioManager.playNavTick();
        const targetTop = Math.max(0, getStaticOffsetTop(actEl, fgAboutContent) - 24);
        fgAboutContent.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  });
}

// =========================================================================
// 9. EVENT LISTENERS & KEYBOARD CONTROLS
// =========================================================================
function initEvents() {
  // Quietly unlock Web Audio on first user interaction (zero click-to-enter barrier)
  const unlockOnce = () => {
    audioManager.unlock();
    const soundHint = document.getElementById('intro_sound_hint');
    if (soundHint) soundHint.classList.remove('visible');
    window.removeEventListener('pointerdown', unlockOnce);
    window.removeEventListener('click', unlockOnce);
    window.removeEventListener('touchstart', unlockOnce);
    window.removeEventListener('keydown', unlockOnce);
  };
  window.addEventListener('pointerdown', unlockOnce, { passive: true });
  window.addEventListener('click', unlockOnce, { passive: true });
  window.addEventListener('touchstart', unlockOnce, { passive: true });
  window.addEventListener('keydown', unlockOnce, { passive: true });

  if (gameStartBtn) {
    gameStartBtn.addEventListener('click', () => {
      const active = HOME_PROJECTS[selectedProjectIndex] || HOME_PROJECTS[0];
      if (active) openProjectHub(active.id);
    });
  }

  if (actionDetailsBtn) {
    actionDetailsBtn.addEventListener('click', () => {
      const active = HOME_PROJECTS[selectedProjectIndex] || HOME_PROJECTS[0];
      if (active) openProjectHub(active.id);
    });
  }

  if (accountViewBioBtn) {
    accountViewBioBtn.addEventListener('click', () => navigateToTabById('tab_about_btn'));
  }

  if (aboutJumpConnectBtn) {
    aboutJumpConnectBtn.addEventListener('click', () => {
      const connectAct = document.getElementById('act_connect');
      if (connectAct && fgAboutContent) {
        audioManager.playSelect();
        const targetTop = Math.max(0, getStaticOffsetTop(connectAct, fgAboutContent) - 24);
        fgAboutContent.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  }

  if (aboutOpenConceptBtn) {
    aboutOpenConceptBtn.addEventListener('click', () => openProjectHub('concept-art-characters'));
  }

  if (aboutOpenCommunityBtn) {
    aboutOpenCommunityBtn.addEventListener('click', () => navigateToTabById('tab_friends_btn'));
  }

  if (ctaHomeJumpBtn) {
    ctaHomeJumpBtn.addEventListener('click', () => navigateToTabById('tab_home_btn'));
  }

  if (ctaProjectsJumpBtn) {
    ctaProjectsJumpBtn.addEventListener('click', () => navigateToTabById('tab_store_btn'));
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectHub);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectHub);

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', () => stepLightbox(1));

  window.addEventListener('keydown', (e) => {
    if (imageLightbox && imageLightbox.classList.contains('open')) {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      }
      return;
    }

    if (e.key === 'Escape') {
      if (mutControlPanel && mutControlPanel.classList.contains('open')) {
        closeMutControlPanel();
        return;
      }
      if (consoleProjectModal && consoleProjectModal.classList.contains('open')) {
        closeProjectHub();
        return;
      }
    }

    if (
      (mutControlPanel && mutControlPanel.classList.contains('open')) ||
      (consoleProjectModal && consoleProjectModal.classList.contains('open'))
    ) {
      return;
    }

    if (consoleUi && consoleUi.style.display === 'block') {
      // Quick shortcut to toggle MUT menu
      if ((e.key === 'm' || e.key === 'M') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        toggleMutControlPanel();
        return;
      }

      // Carousel navigation when Home tab is active
      if (currentTabIndex === 0 && HOME_PROJECTS.length > 0) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          selectProject((selectedProjectIndex + 1) % HOME_PROJECTS.length);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          selectProject((selectedProjectIndex - 1 + HOME_PROJECTS.length) % HOME_PROJECTS.length);
        } else if (e.key === 'Enter' && document.activeElement === document.body) {
          const active = HOME_PROJECTS[selectedProjectIndex];
          if (active) openProjectHub(active.id);
        }
      }
    }
  });
}

// =========================================================================
// 10. BOOTSTRAP
// =========================================================================
function bootstrap() {
  initIntro();
  startClock();
  initTabs();
  initCarousel();
  initLibrary();
  initEventsArchive();
  initControlPanel();
  initCinematicAboutCamera();
  initEvents();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
