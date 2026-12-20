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
