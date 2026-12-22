/* 1. THEME COLOR VARIABLES (EDIT COLORS HERE TO UPDATE THE WHOLE SITE) */
:root {
  --crimson-red: #B81D24;
  --dark-red: #8A1117;
  --warm-gold: #D4AF37;
  --bright-gold: #FFD700;
  --charcoal: #1E1E1E;
  --charcoal-btn: #2E2E2E;
  --charcoal-hover: #3D3D3D;
  --parchment-bg: #EAE0CE;
  --cream-tint: #FAF7F2;
  --cream-hover: #FFF9EF;
  --card-white: #FFFFFF;
}

/* 2. RESET & BASE PAGE STYLES */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* SMOOTH SCROLLING WHEN CLICKING A CATEGORY */
html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: var(--parchment-bg);
  background-image:
    linear-gradient(45deg, rgba(184, 29, 36, 0.04) 25%, transparent 25%),
    linear-gradient(-45deg, rgba(184, 29, 36, 0.04) 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, rgba(212, 175, 55, 0.08) 75%),
    linear-gradient(-45deg, transparent 75%, rgba(212, 175, 55, 0.08) 75%);
  background-size: 40px 40px;
  color: var(--charcoal);
  line-height: 1.6;
}

/* UTILITY CLASS TO HIDE INACTIVE PAGES OR POP-UPS */
.hidden {
  display: none !important;
}

.gold-divider {
  width: 110px;
  height: 0px;
  border-top: 3px solid var(--warm-gold);
  margin: 10px auto 20px;
}

/* 3. TOP HEADER, LIVE STATUS PILL & FOLDER-TAB TOOLBAR */
.top-banner-wrapper {
  max-width: 1180px; /* MATCHES EXACT WIDTH OF ABOUT US AND LOCATION CARDS */
  width: 92%;
  margin: 25px auto 30px;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
  border-top: 5px solid var(--crimson-red);
}

.brand-header {
  text-align: center;
  padding: 36px 24px 30px;
  /* WARM IVORY-TO-GOLD RADIAL GLOW */
  background: radial-gradient(circle at top, #FFFDF9 50%, #EDE0C8 100%);
  /* SUBTLE INNER GOLD FRAME BORDER */
  box-shadow: inset 0 0 0 8px var(--card-white), inset 0 0 0 10px rgba(212, 175, 55, 0.45);
}

.brand-header h1 {
  color: var(--crimson-red);
  font-size: 2.3rem;
  letter-spacing: 0.8px;
  margin-bottom: 8px;
  /* SUBTLE GOLD HIGHLIGHT BEHIND RED LETTERS */
  text-shadow: 1px 1px 0px rgba(212, 175, 55, 0.35);
}

.tagline {
  color: #555555;
  font-size: 1.05rem;
  margin-bottom: 14px;
}

/* LIVE OPEN / CLOSED STATUS BADGE */
.status-pill {
  display: inline-block;
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 700;
  margin-bottom: 14px;
  letter-spacing: 0.3px;
}

.status-open {
  background-color: #E6F7ED;
  color: #137333;
  border: 1px solid #34A853;
}

.status-closed {
  background-color:#FCE8E6;
  color: var(--crimson-red);
  border: 1px solid var(--crimson-red);
}

/* CALL TO ORDER BUTTON */
.call-btn {
  display: inline-block;
  background-color: var(--crimson-red);
  color: var(--card-white);
  text-decoration: none;
  padding: 10px 24px;
  border-radius: 5px;
  font-weight: bold;
  border: 1px solid var(--warm-gold);
  transition: 0.2s;
}

.call-btn:hover {
  background-color: var(--dark-red);
  color: var(--card-white);
}

/* FOLDER-TAB NAVIGATION BAR */
.navbar {
  background-color: var(--charcoal);
  padding: 12px 20px 0;
  display: flex;
  justify-content: center;
  border-top: 2px solid var(--warm-gold);
  border-bottom: 9px solid var(--crimson-red);
  box-shadow: inset 0 -2px 0 var(--warm-gold);
}

.nav-links {
  display: flex;
  width: 100%;
  max-width: 700px;
  gap: 12px;
}

.nav-btn {
  flex: 1;
  background: var(--charcoal-btn);
  color: var(--card-white);
  border: 2px solid var(--warm-gold);
  border-bottom: none;
  padding: 12px 20px;
  font-size: 17px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 8px 8px 0 0;
  transition: 0.2s;
}

.nav-btn:hover {
  background-color: var(--charcoal-hover);
  border-color: var(--bright-gold);
}

.nav-btn.active {
  background-color: var(--crimson-red);
  border-color: var(--warm-gold);
  color: var(--card-white);
}

/* 4. HOME PAGE: HERO BANNER, ABOUT US, LOCATION & HOURS */
.hero-section {
  background-image: url('hero-bg.png');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center 45%;
  width: 100%;
  min-height: 450px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.hero-overlay {
  background: rgba(25, 15, 15, 0.62);
  color: var(--card-white);
  padding: 40px 25px;
  width: 100%;
  min-height: 450px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.hero-overlay h2 {
  font-size: 2.8rem;
  color: var(--warm-gold);
  margin-bottom: 14px;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.85);
}

.hero-overlay p {
  font-size: 1.55rem;
  max-width: 750px;
  text-shadow: 1px 1px 6px rgba(0, 0, 0, 0.85);
}

/* HOME CONTENT CONTAINERS */
.content-section {
  max-width: 1180px;
  width: 92%;
  margin: 35px auto;
  padding: 0;
}

.about-section {
  background-color: var(--card-white);
  padding: 35px;
  border-radius: 8px;
  border-top: 4px solid var(--crimson-red);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  text-align: center;
}

/* LOCATION & HOURS 2-COLUMN GRID */
.info-grid {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 25px;
}

/* STACKS HOURS AND CARRYOUT INFO CARDS NEATLY IN RIGHT COLUMN */
.right-column {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.info-card {
  background-color: var(--card-white);
  padding: 25px;
  border-radius: 8px;
  border-top: 4px solid var(--crimson-red);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.info-card h2 {
  text-align: center;
  font-size: 1.4rem;
  color: var(--charcoal);
}

.location-card {
  display: flex;
  flex-direction: column;
}

.map-box {
  position: relative;
  flex: 1;
  min-height: 240px;
  margin: 18px 8px 6px;
  border: 2px solid var(--warm-gold);
  border-radius: 6px;
  overflow: hidden;
}

.map-box iframe {
  position: absolute;
  top: 0; left: 0;
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
}

.hours-list {
  list-style: none;
  margin-top: 10px;
}

.hours-list li {
  display: flex;
  justify-content: space-between;
  padding: 12px 6px;
  border-bottom: 1px solid #D8CFC0;
  font-weight: 500;
}

.hours-list li:last-child {
  border-bottom: none;
}

.allergy-note {
  margin-top: 12px;
  font-size: 0.9rem;
  color: #555555;
  text-align: center;
  font-style: italic;
}

/* 5. MENU PAGE: SIDEBAR, SEARCH BAR, SUBTITLES & DISH CARDS */
.menu-layout {
 max-width: 1180px;
 width: 92%;
 margin: 0 auto 40px;
 display: grid;
 grid-template-columns: 240px 1fr; /* LEFT = 240px, RIGHT = REMAINING WIDTH */
 gap: 25px;
 align-items: start;
}

/* STICKY SCROLLABLE CATEGORY SIDEBAR */
.category-sidebar {
  background-color: var(--card-white);
  padding: 20px 15px;
  border-radius: 8px;
  border-top: 4px solid var(--crimson-red);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 20px; /* STAYS VISIBLE WHILE SCROLLING DOWN THE MENU */
  max-height: calc(100vh - 40px); /* FITS NEATLY INSIDE SCREEN HEIGHT */
  overflow-y: auto;
}

.category-sidebar h3 {
  text-align: center;
  color: var(--charcoal);
  font-size: 1.25rem;
}

#category-nav-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.cat-link-btn {
  display: block;
  width: 100%;
  text-align: left;
  background: var(--cream-tint);
  color: var(--charcoal);
  text-decoration: none;
  padding: 9px 12px;
  border-radius: 5px;
  font-size: 0.95rem;
  font-weight: 600;
  border-left: 3px solid transparent;
  transition: 0.15s;
}

.cat-link-btn:hover, .cat-link-btn.active-cat {
  background-color: var(--cream-hover);
  border-left-color: var(--crimson-red);
  color: var(--crimson-red);
  font-weight: 700;
}

/* LIVE MENU SEARCH BAR */
.search-bar-box {
  background-color: var(--card-white);
  padding: 15px 18px;
  border-radius: 8px;
  border-top: 4px solid var(--crimson-red);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  margin-bottom: 20px;
}

.search-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

#menu-search-input {
  width: 100%;
  padding: 12px 40px 12px 16px;
  font-size: 1rem;
  border: 2px solid #D8CFC0;
  border-radius: 6px;
  background-color: var(--cream-tint);
  color: var(--charcoal);
  outline: none;
  transition: 0.2s;
}

#menu-search-input:focus {
  border-color: var(--crimson-red);
  background-color: var(--card-white);
}

.clear-search-btn {
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #777777;
  cursor: pointer;
  line-height: 1;
}

.clear-search-btn:hover {
  color: var(--crimson-red);
}

/* CATEGORY CARDS, SUBTITLES & DISH ROWS */
.menu-category-card {
  background-color: var(--card-white);
  padding: 25px 28px;
  border-radius: 8px;
  border-top: 4px solid var(--crimson-red);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  margin-bottom: 25px;
  scroll-margin-top: 20px; /* LEAVES BREATHING ROOM AT TOP WHEN JUMPED TO */
}

.menu-category-card h2 {
  color: var(--crimson-red);
  font-size: 1.5rem;
  margin-bottom: 4px;
}

.menu-category-card .gold-divider {
  margin: 8px 0 12px; /* ALIGNS GOLD BAR TO THE LEFT UNDER CATEGORY TITLE */
}

.category-subtitle {
  color: #555555;
  font-size: 0.95rem;
  font-style: italic;
  margin-bottom: 6px;
}

.dish-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 13px 12px;
  border-bottom: 1px solid #E5DDD0;
  border-left: 4px solid transparent;
  cursor: pointer;
  border-radius: 5px;
  transition: 0.15s;
}

.dish-row:last-child {
  border-bottom: none;
}

.dish-row:hover, .dish-row.selected-dish {
  background-color: var(--cream-hover);
  border-left: 4px solid var(--crimson-red);
}

.dish-row.sold-out {
  opacity: 0.55;
  cursor: not-allowed;
  background-color: #F4F1EB;
}

.dish-row.sold-out:hover {
  border-left-color: transparent;
  background-color: #F4F1EB;
}

.sold-out-badge {
  display: inline-block;
  background-color: #666666;
  color: #FFFFFF;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  padding: 2px 7px;
  border-radius: 4px;
  margin-left: 8px;
  vertical-align: middle;
}

.dish-name {
  font-weight: 600;
  font-size: 1.05rem;
  color: var(--charcoal);
}

.dish-price {
  font-weight: 700;
  color: var(--crimson-red);
  font-size: 1rem;
  white-space: nowrap;
  margin-left: 15px;
}

.empty-category-note {
  color: #888888;
  font-style: italic;
  font-size: 0.95rem;
  padding: 8px 0;
}

/* 6. DISH DETAILS & ADD-TO-ORDER POP-UP MODAL */
.modal-backdrop {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(20, 15, 15, 0.65);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
}

.modal-box {
  background: var(--card-white);
  max-width: 680px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  padding: 30px 32px;
  position: relative;
  border-radius: 10px;
  border-top: 5px solid var(--crimson-red);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.35);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h2 {
  color: var(--crimson-red);
  font-size: 1.75rem;
}

.close-btn {
  background: none;
  border: none;
  font-size: 2rem;
  line-height: 1;
  color: #555555;
  cursor: pointer;
}

.close-btn:hover {
  color: var(--crimson-red);
}

.spicy-tag {
  display: inline-block;
  background-color: #FFF0F0;
  color: var(--crimson-red);
  border: 1px solid var(--crimson-red);
  padding: 3px 10px;
  border-radius: 4px;
  font-weight: bold;
  font-size: 0.85rem;
  margin-bottom: 10px;
}

.modal-section {
  margin-top: 14px;
}

.modal-section h4 {
  font-size: 0.88rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #666666;
  margin-bottom: 6px;
}

/* SIZE RADIO OPTIONS & ADD-ON CHECKLISTS */
.modal-options-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.option-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 12px;
  background-color: var(--cream-tint);
  border: 1px solid #E2D6C1;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: 0.15s;
}

.option-row:hover {
  background-color: var(--cream-hover);
  border-color: var(--crimson-red);
}

.option-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.option-left input {
  accent-color: var(--crimson-red);
  width: 17px;
  height: 17px;
  cursor: pointer;
}

.option-price {
  color: var(--crimson-red);
  font-weight: 700;
}

/* SPECIAL INSTRUCTIONS BOX */
#modal-instructions {
  width: 100%;
  padding: 10px 12px;
  border: 2px solid #D8CFC0;
  border-radius: 6px;
  background-color: var(--cream-tint);
  font-family: inherit;
  font-size: 0.95rem;
  resize: vertical;
  min-height: 62px;
  outline: none;
}

#modal-instructions:focus {
  border-color: var(--crimson-red);
  background-color: var(--card-white);
}

/* QUANTITY STEPPER & ADD TO ORDER BUTTON */
.modal-footer-actions {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #E5DDD0;
}

.qty-control {
  display: flex;
  align-items: center;
  border: 2px solid #D8CFC0;
  border-radius: 6px;
  overflow: hidden;
  background-color: var(--cream-tint);
}

.qty-btn {
  background: none;
  border: none;
  padding: 8px 14px;
  font-size: 1.2rem;
  font-weight: bold;
  color: var(--charcoal);
  cursor: pointer;
}

.qty-btn:hover {
  background-color: var(--cream-hover);
  color: var(--crimson-red);
}

#modal-qty-display {
  padding: 0 12px;
  font-weight: 700;
  font-size: 1.05rem;
}

.add-to-order-btn {
  flex: 1;
  background-color: var(--crimson-red);
  color: var(--card-white);
  border: 1px solid var(--warm-gold);
  padding: 12px 18px;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s;
}

.add-to-order-btn:hover {
  background-color: var(--dark-red);
}

/* 7. MY ORDER TAB, CHECKOUT FORM, FLOATING CART & RECEIPT */
.order-container {
  max-width: 820px;
}

.order-subtitle {
  text-align: center;
  color: #555555;
  margin-bottom: 20px;
}

.empty-cart-box {
  text-align: center;
  padding: 35px 15px;
  color: #666666;
  font-size: 1.05rem;
}

.cart-item-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 15px;
  padding: 15px 12px;
  border-bottom: 1px solid #E5DDD0;
}

.cart-item-info h4 {
  font-size: 1.08rem;
  color: var(--charcoal);
}

.cart-item-meta {
  font-size: 0.9rem;
  color: #555555;
  margin-top: 3px;
}

.cart-item-notes {
  font-size: 0.88rem;
  color: var(--crimson-red);
  font-style: italic;
  margin-top: 4px;
}

.cart-item-right {
  text-align: right;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}

.cart-item-total {
  font-weight: 700;
  color: var(--crimson-red);
  font-size: 1.05rem;
}

.cart-qty-control {
  display: flex;
  align-items: center;
  border: 1px solid #D8CFC0;
  border-radius: 5px;
  background-color: var(--cream-tint);
  overflow: hidden;
}

.cart-qty-btn {
  background: none;
  border: none;
  padding: 4px 10px;
  font-size: 1rem;
  font-weight: 700;
  color: var(--charcoal);
  cursor: pointer;
}

.cart-qty-btn:hover {
  background-color: var(--cream-hover);
  color: var(--crimson-red);
}

.cart-qty-num {
  padding: 0 8px;
  font-weight: 700;
  font-size: 0.95rem;
}

.order-totals-box {
  background-color: var(--cream-tint);
  border: 1px solid #E2D6C1;
  border-radius: 6px;
  padding: 16px 18px;
  margin: 20px 0;
}

.total-row {
  display: flex;
  justify-content: space-between;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--charcoal);
}

.tax-note {
  font-size: 0.85rem;
  color: #666666;
  margin-top: 4px;
}

.checkout-heading {
  margin-bottom: 12px;
  color: var(--charcoal);
  font-size: 1.2rem;
}

.checkout-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-row-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.form-group label {
  font-weight: 600;
  font-size: 0.92rem;
}

.form-group input {
  padding: 10px 12px;
  border: 2px solid #D8CFC0;
  border-radius: 6px;
  background-color: var(--cream-tint);
  font-size: 1rem;
  outline: none;
}

.form-group input:focus {
  border-color: var(--crimson-red);
  background-color: var(--card-white);
}

.order-error-msg {
  color: var(--crimson-red);
  font-weight: 600;
  text-align: center;
  margin-top: 6px;
}

/* FLOATING CART PILL */
.floating-cart-btn {
  position: fixed;
  bottom: 22px;
  right: 22px;
  z-index: 900;
  background-color: var(--crimson-red);
  color: var(--card-white);
  border: 2px solid var(--warm-gold);
  padding: 13px 22px;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 700;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);
  cursor: pointer;
  transition: 0.2s;
}

.floating-cart-btn:hover {
  background-color: var(--dark-red);
  transform: translateY(-2px);
}

/* RECEIPT SUMMARY VIEW */
.receipt-badge {
  background-color: #E6F7ED;
  color: #137333;
  border: 1px solid #34A853;
  font-weight: 700;
  text-align: center;
  padding: 8px 14px;
  border-radius: 6px;
  margin-bottom: 14px;
}

.receipt-tip {
  text-align: center;
  color: #444444;
  margin-bottom: 18px;
}

.receipt-details {
  background-color: var(--cream-tint);
  border: 1px dashed #B8A990;
  border-radius: 6px;
  padding: 18px;
  margin-bottom: 18px;
  line-height: 1.7;
}

.receipt-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

/* PRINT STYLES (HIDES HEADER, TABS & FOOTER WHEN CUSTOMER PRINTS RECEIPT) */
@media print {
  .top-banner-wrapper,
  .floating-cart-btn,
  .receipt-actions,
  footer {
    display: none !important;
  }
  body {
    background: #FFFFFF;
  }
  .receipt-card {
    box-shadow: none;
    border: none;
  }
}

/* FOOTER & MOBILE RESPONSIVE RULES */
footer {
  background-color: var(--charcoal);
  color: #CCCCCC;
  text-align: center;
  padding: 20px;
  margin-top: 50px;
  font-size: 0.9rem;
}

/* MOBILE RESPONSIVE: TURNS LEFT SIDEBAR INTO A HORIZONTAL SCROLL BAR */
@media (max-width: 768px) {
  .menu-layout {
    grid-template-columns: 1fr;
  }
  .category-sidebar {
    position: sticky;
    top: 0;
    z-index: 50;
    max-height: none;
    padding: 10px 12px;
    border-radius: 0 0 8px 8px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.14);
  }
  /* HIDE THE "CATEGORIES" TITLE AND GOLD BAR ON PHONES TO KEEP STICKY BAR SUPER SLIM */
  .category-sidebar h3, .category-sidebar .gold-divider {
    display: none;
  }
  #category-nav-list {
    flex-direction: row;
    overflow-x: auto;
    padding-bottom: 2px;
    gap: 8px;
  }
  .cat-link-btn {
    white-space: nowrap;
    padding: 6px 12px;
    font-size: 0.9rem;
    border-left: none;
    border-bottom: 3px solid transparent;
  }
  .cat-link-btn:hover, .cat-link-btn.active-cat {
    border-left-color: transparent;
    border-bottom-color: var(--crimson-red);
  }
}

/* STACK LOCATION & HOURS VERTICALLY ON PHONES, PRINT STYLES */
@media (max-width: 650px) {
  .info-grid {
    grid-template-columns: 1fr;
  }
  .brand-header h1 {
    font-size: 1.7rem;
  }
  .modal-footer-actions {
    flex-direction: column;
  }
  .add-to-order-btn {
    width: 100%;
  }
  .form-row-2 {
    grid-template-columns: 1fr;
  }
  .floating-cart-btn {
    left: 16px;
    right: 16px;
    bottom: 16px;
    text-align: center;
  }
}
