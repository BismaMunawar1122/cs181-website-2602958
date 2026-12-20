'use strict';

/* =========================================================
   Boredom Lab - shared behaviour for every page.
   Each block checks that its elements exist, because not
   every page uses every feature.
   ========================================================= */

/* ---------- Small helpers ---------- */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const readStorage = (key) => {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
};

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    /* Storage can be blocked (for example in private mode).
       The toggle still works for this visit. */
  }
};

/* ---------- Footer year ---------- */
const yearElement = $('#year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* ---------- Mobile menu ---------- */
const menuToggle = $('#menu-toggle');
const siteNav = $('#site-nav');
if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? 'Close' : 'Menu';
  });
}

/* ---------- Dark mode ---------- */
const THEME_KEY = 'boredom-lab-theme';
const themeToggle = $('#theme-toggle');

const applyTheme = (isDark) => {
  document.body.classList.toggle('dark', isDark);
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.textContent = isDark ? 'Light mode' : 'Dark mode';
  }
};

applyTheme(readStorage(THEME_KEY) === 'dark');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark');
    applyTheme(isDark);
    writeStorage(THEME_KEY, isDark ? 'dark' : 'light');
  });
}

/* ---------- Back to top ---------- */
const toTopButton = $('#to-top');
if (toTopButton) {
  window.addEventListener('scroll', () => {
    toTopButton.hidden = window.scrollY < 400;
  });

  toTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
