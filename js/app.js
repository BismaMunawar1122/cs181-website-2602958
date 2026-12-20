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

/* ---------- Gallery: shared state ---------- */
const galleryGrid = $('#card-grid');
const galleryStatus = $('#status');
const galleryState = { items: [], category: 'all', term: '' };

/* ---------- Gallery: one card ---------- */
const createCard = (item) => {
  const card = document.createElement('article');
  card.className = 'card';

  const image = document.createElement('img');
  image.src = `images/${item.image}`;
  image.alt = `Illustration for the experiment "${item.name}"`;
  image.loading = 'lazy';

  const body = document.createElement('div');
  body.className = 'card-body';

  const category = document.createElement('span');
  category.className = 'card-category';
  category.textContent = item.category;

  const title = document.createElement('h2');
  title.className = 'card-title';
  title.textContent = item.name;

  const description = document.createElement('p');
  description.textContent = item.description;

  const meta = document.createElement('p');
  meta.className = 'card-meta';
  meta.textContent = `${item.duration} \u00B7 ${item.difficulty}`;

  body.append(category, title, description, meta);
  card.append(image, body);
  return card;
};

/* ---------- Gallery: draw the current selection ---------- */
const renderGallery = () => {
  if (!galleryGrid || !galleryStatus) {
    return;
  }

  const visible = galleryState.items
    .filter((item) => galleryState.category === 'all' || item.category === galleryState.category)
    .filter((item) => `${item.name} ${item.description}`.toLowerCase().includes(galleryState.term));

  galleryGrid.textContent = '';

  if (visible.length === 0) {
    galleryStatus.textContent = 'Nothing matches yet - try another word or category.';
    return;
  }

  galleryStatus.textContent = `Showing ${visible.length} of ${galleryState.items.length} experiments.`;
  visible.forEach((item) => galleryGrid.append(createCard(item)));
};

/* ---------- Gallery: load the JSON data ---------- */
const loadExperiments = async () => {
  if (!galleryGrid) {
    return;
  }

  try {
    const response = await fetch('data/items.json');
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    galleryState.items = await response.json();
    renderGallery();
  } catch (error) {
    if (galleryStatus) {
      galleryStatus.textContent = 'The experiments could not be loaded. Check your connection and refresh the page.';
    }
  }
};

loadExperiments();

/* ---------- Gallery: category filters ---------- */
const filterButtons = $$('.filter-button');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    galleryState.category = button.dataset.category;
    filterButtons.forEach((other) => other.classList.toggle('active', other === button));
    renderGallery();
  });
});

/* ---------- Gallery: live search ---------- */
const searchInput = $('#search');
if (searchInput) {
  searchInput.addEventListener('input', () => {
    galleryState.term = searchInput.value.trim().toLowerCase();
    renderGallery();
  });
}

/* ---------- Contact form validation ---------- */
const cureForm = $('#cure-form');
if (cureForm) {
  const feedback = $('#form-feedback');
  const nameInput = $('#name');
  const emailInput = $('#email');
  const categorySelect = $('#category');
  const messageInput = $('#message');
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const showFeedback = (errors) => {
    feedback.textContent = '';
    feedback.className = 'form-feedback';

    if (errors.length === 0) {
      feedback.classList.add('success');
      feedback.textContent = 'Thank you! Your cure has been logged for review.';
      return;
    }

    feedback.classList.add('error');
    feedback.textContent = 'Please fix these before sending:';

    const list = document.createElement('ul');
    errors.forEach((error) => {
      const line = document.createElement('li');
      line.textContent = error;
      list.append(line);
    });
    feedback.append(list);
  };

  cureForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const errors = [];

    if (nameInput.value.trim() === '') {
      errors.push('Tell us your name.');
    }
    if (!EMAIL_PATTERN.test(emailInput.value.trim())) {
      errors.push('That email address does not look valid.');
    }
    if (categorySelect.value === '') {
      errors.push('Pick a category for your cure.');
    }
    if (messageInput.value.trim().length < 10) {
      errors.push('Describe your cure in at least 10 characters.');
    }

    showFeedback(errors);

    if (errors.length === 0) {
      cureForm.reset();
    }
  });
}

/* ---------- Lab clock ---------- */
const clockElement = $('#clock');
if (clockElement) {
  const renderClock = () => {
    clockElement.textContent = new Date().toLocaleTimeString();
  };
  renderClock();
  setInterval(renderClock, 1000);
}
