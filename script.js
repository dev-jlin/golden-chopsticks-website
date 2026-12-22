const ALLOW_CLOSED_TEST_ORDERS = false; // true IS FOR TESTING
// ==============================================================================================
// 0. WEB3FORMS CONFIGURATION (PASTE YOUR ACCESS KEY FROM web3forms.com HERE)
// ==============================================================================================
const WEB3FORMS_ACCESS_KEY = "WEB3FORMS_ACCESS_KEY_HERE";

// ==============================================================================================
// 1. MENU CATEGORIES & CATEGORY-LEVEL ADD-ON RULES
// ==============================================================================================
const categories = [
  "Soup",
  "Appetizers",
  "Fried Rice",
  "Lo Mein",
  "Chow Mein",
  "Chop Suey",
  "Sweet & Sour",
  "Egg Foo Young",
  "Vegetarian",
  "Chicken",
  "Pork",
  "Beef",
  "Seafood",
  "Mei Fun",
  "Diet Special",
  "Combination Dinner",
  "Chef's Special",
  "Lunch Specials",
  "Side Order"
];

// OPTIONAL SUBTITLES DISPLAYED UNDER CATEGORY HEADINGS
const categorySubtitles = {
  "Soup": "Served with fried crispy noodles",
  "Chow Mein": "Served with white rice and crispy noodles",
  "Chop Suey": "Served with steamed white rice",
  "Sweet & Sour": "Served with steamed white rice",
  "Egg Foo Young": "Served with steamed white rice and brown gravy",
  "Vegetarian": "Served with steamed white rice",
  "Chicken": "Served with steamed white rice",
  "Pork": "Served with steamed white rice",
  "Beef": "Served with steamed white rice",
  "Seafood": "Served with steamed white rice",
  "Mei Fun": "Rice noodles",
  "Diet Special": "All dishes are steamed with sauce on the side. Served with steamed white rice",
  "Combination Dinner": "Served with fried rice. Choice of Egg Roll, Soda, Wonton or Egg Drop Soup",
  "Chef's Special": "Served with steamed white rice",
  "Lunch Specials": "Tue. – Sat.: 11:00 AM – 3:00 PM | Served with fried rice. Choice of Egg Roll or Soda"
};

// DEFINE OPTION GROUPS BY CATEGORY (TYPE: "RADIO" = PICK 1, TYPE: "CHECKBOX" = PICK ANY)
const entreeUpgradeGroups = [
  {
    title: "Rice Substitutions",
    type: "radio",
    choices: [
      { label: "Steamed White Rice (Default)", price: 0 },
      { label: "Substitute White Rice for Fried Rice", price: 2.00 },
      { label: "Substitute White Rice for Vegetable Fried Rice", price: 2.50 },
      { label: "Substitute White Rice for Chicken Fried Rice", price: 2.50 },
      { label: "Substitute White Rice for Pork Fried Rice", price: 2.50 },
      { label: "Substitute White Rice for Beef Fried Rice", price: 2.95 },
      { label: "Substitute White Rice for Shrimp Fried Rice", price: 2.95 },
      { label: "Substitute White Rice for House Fried Rice", price: 3.25 }
    ]
  }
];

const comboUpgradeGroups = [
  {
    title: "Rice Substitutions",
    type: "radio",
    choices: [
      { label: "Fried Rice (Default)", price: 0 },
      { label: "Substitute Fried Rice for Vegetable Fried Rice", price: 2.50 },
      { label: "Substitute Fried Rice for Chicken Fried Rice", price: 2.50 },
      { label: "Substitute Fried Rice for Pork Fried Rice", price: 2.50 },
      { label: "Substitute Fried Rice for Beef Fried Rice", price: 2.95 },
      { label: "Substitute Fried Rice for Shrimp Fried Rice", price: 2.95 },
      { label: "Substitute Fried Rice for House Fried Rice", price: 3.25 }
    ]
  },
  {
    title: "Combo Side (Pick One)",
    type: "radio",
    choices: [
      { label: "Egg Roll", price: 0 },
      { label: "Can Soda", price: 0 },
      { label: "Wonton Soup", price: 0 },
      { label: "Egg Drop Soup", price: 0 },
      { label: "No Side", price: 0 }
    ]
  }
];

const lunchUpgradeGroups = [
  {
    title: "Rice Substitutions",
    type: "radio",
    choices: [
      { label: "Fried Rice (Default)", price: 0 },
      { label: "Substitute Fried Rice for Vegetable Fried Rice", price: 2.50 },
      { label: "Substitute Fried Rice for Chicken Fried Rice", price: 2.50 },
      { label: "Substitute Fried Rice for Pork Fried Rice", price: 2.50 },
      { label: "Substitute Fried Rice for Beef Fried Rice", price: 2.95 },
      { label: "Substitute Fried Rice for Shrimp Fried Rice", price: 2.95 },
      { label: "Substitute Fried Rice for House Fried Rice", price: 3.25 }
    ]
  },
  {
    title: "Lunch Side (Pick One)",
    type: "radio",
    choices: [
      { label: "Egg Roll", price: 0 },
      { label: "Can Soda", price: 0 },
      { label: "No Side", price: 0 }
    ]
  }
];

const categoryAddons = {
  "Chow Mein": entreeUpgradeGroups,
  "Chop Suey": entreeUpgradeGroups,
  "Sweet & Sour": entreeUpgradeGroups,
  "Egg Foo Young": entreeUpgradeGroups,
  "Vegetarian": entreeUpgradeGroups,
  "Chicken": entreeUpgradeGroups,
  "Pork": entreeUpgradeGroups,
  "Beef": entreeUpgradeGroups,
  "Seafood": entreeUpgradeGroups,
  "Diet Special": entreeUpgradeGroups,
  "Combination Dinner": comboUpgradeGroups,
  "Chef's Special": entreeUpgradeGroups,
  "Lunch Specials": lunchUpgradeGroups
};

// ==============================================================================================
// 2. MENU ITEMS DATA (PRICES STORED AS NUMBERS FOR CLEAN MATH)
// ==============================================================================================
const menuItems = [
  // =========================== SOUP (9 ITEMS) ===========================
  {
    category: "Soup",
    name: "1. Wonton Soup",
    spicy: false,
    description: "Handmade pork-filled wontons simmered in a savory, clear chicken broth with fresh scallions.",
    ingredients: "Pork, wonton wrappers, chicken broth, green onions.",
    sizes: [
      { label: "Pt.", price: 3.85 },
      { label: "Qt.", price: 6.25 }
    ]
  },
  {
    category: "Soup",
    name: "2. Egg Drop Soup",
    spicy: false,
    description: "Silky ribbons of whisked egg swirled into a warm, savory golden chicken broth.",
    ingredients: "Chicken broth, eggs, green onions.",
    sizes: [
      { label: "Pt.", price: 4.52 },
      { label: "Qt.", price: 7.25 }
    ]
  },
  {
    category: "Soup",
    name: "3. Vegetable Soup",
    spicy: false,
    description: "A light, comforting broth loaded with fresh seasonal Chinese vegetables.",
    ingredients: "Broccoli, carrots, snow peas, napa cabbage, mushrooms, vegetable broth.",
    sizes: [
      { label: "Pt.", price: 3.85 },
      { label: "Qt.", price: 6.25 }
    ]
  },
  {
    category: "Soup",
    name: "4. Mixed Wonton Egg Drop Soup",
    spicy: false,
    description: "The best of both worlds: tender pork wontons combined with silky egg drop ribbons in golden broth.",
    ingredients: "Pork wontons, eggs, chicken broth, green onions.",
    sizes: [
      { label: "Pt.", price: 4.94 },
      { label: "Qt.", price: 7.57 }
    ]
  },
  {
    category: "Soup",
    name: "5. Chicken Rice Soup",
    spicy: false,
    description: "Tender slices of white-meat chicken and steamed white rice in a soothing, flavorful chicken broth.",
    ingredients: "Chicken breast, white rice, chicken broth, green onions.",
    sizes: [
      { label: "Pt.", price: 3.94 },
      { label: "Qt.", price: 6.57 }
    ]
  },
  {
    category: "Soup",
    name: "6. Chicken Noodle Soup",
    spicy: false,
    description: "Tender white-meat chicken and soft egg noodles simmered in a rich, savory chicken broth.",
    ingredients: "Chicken breast, lo mein noodles, chicken broth, green onions.",
    sizes: [
      { label: "Pt.", price: 3.94 },
      { label: "Qt.", price: 6.57 }
    ]
  },
  {
    category: "Soup",
    name: "7. Hot & Sour Soup",
    spicy: true,
    description: "A bold, tangy, and peppery broth packed with tofu, bamboo shoots, wood ear mushrooms, and egg ribbons.",
    ingredients: "Tofu, eggs, bamboo shoots, wood ear mushrooms, white pepper, vinegar, soy sauce.",
    sizes: [
      { label: "Qt.", price: 7.50 }
    ]
  },
  {
    category: "Soup",
    name: "8. House Special Soup",
    spicy: false,
    description: "A hearty chef's combination of shrimp, chicken, roast pork, and fresh vegetables in savory broth.",
    ingredients: "Shrimp, chicken, roast pork, broccoli, carrots, snow peas, mushrooms, chicken broth.",
    sizes: [
      { label: "Qt.", price: 9.75 }
    ]
  },
  {
    category: "Soup",
    name: "9. Seafood Soup",
    spicy: false,
    description: "Delicate jumbo shrimp, imitation crabmeat, and scallops simmered with mixed vegetables in a light broth.",
    ingredients: "Shrimp, scallops, crab stick, mixed Chinese vegetables, seasoned broth.",
    sizes: [
      { label: "Qt.", price: 10.55 }
    ]
  },
  // =========================== APPETIZERS (18 ITEMS) ===========================
  {
    category: "Appetizers",
    name: "10. Vegetable Egg Roll (2)",
    spicy: false,
    description: "Two crispy golden-fried rolls stuffed with seasoned shredded cabbage, carrots, and celery.",
    ingredients: "Cabbage, carrots, celery, crispy wheat wrapper.",
    sizes: [
      { label: "Regular (2 pcs)", price: 4.50 }
    ]
  },
  {
    category: "Appetizers",
    name: "11. Egg Roll",
    spicy: false,
    description: "Classic crispy Chinese egg roll filled with savory roast pork and shredded vegetables.",
    ingredients: "Roast pork, cabbage, carrots, celery, crispy wheat wrapper.",
    sizes: [
      { label: "Regular (1 pc)", price: 2.31 }
    ]
  },
  {
    category: "Appetizers",
    name: "12. Shrimp Roll",
    spicy: false,
    description: "Crispy fried roll packed with seasoned baby shrimp and fresh shredded vegetables.",
    ingredients: "Shrimp, cabbage, carrots, celery, crispy wheat wrapper.",
    sizes: [
      { label: "Regular (1 pc)", price: 2.63 }
    ]
  },
  {
    category: "Appetizers",
    name: "13. French Fries",
    spicy: false,
    description: "Hot, golden, and crispy crinkle-cut French fries lightly seasoned with salt.",
    ingredients: "Potatoes, vegetable oil, salt.",
    sizes: [
      { label: "Regular", price: 5.24 }
    ]
  },
  {
    category: "Appetizers",
    name: "14. Steamed Dumplings (8)",
    spicy: false,
    description: "Eight tender handmade dumplings filled with seasoned minced pork and scallions, served with house ginger-soy dipping sauce.",
    ingredients: "Ground pork, napa cabbage, green onions, ginger, garlic, dumpling dough.",
    sizes: [
      { label: "Regular (8 pcs)", price: 9.19 }
    ]
  },
  {
    category: "Appetizers",
    name: "15. Fried Dumplings (8)",
    spicy: false,
    description: "Eight golden pan-fried pork potstickers with a crispy bottom and juicy filling, served with savory dipping sauce.",
    ingredients: "Ground pork, napa cabbage, green onions, ginger, garlic, dumpling dough.",
    sizes: [
      { label: "Regular (8 pcs)", price: 9.19 }
    ]
  },
  {
    category: "Appetizers",
    name: "16. Crab Rangoon (6)",
    spicy: false,
    description: "Six crispy golden wonton puffs filled with creamy sweet-savory cream cheese and imitation crabmeat.",
    ingredients: "Imitation crabmeat, cream cheese, green onions, wonton wrapper.",
    sizes: [
      { label: "Regular (6 pcs)", price: 7.30 }
    ]
  },
  {
    category: "Appetizers",
    name: "17. Fried Wonton (12)",
    spicy: false,
    description: "Twelve crunchy golden-fried pork wontons served with sweet and sour dipping sauce.",
    ingredients: "Seasoned pork, wonton wrappers, sweet and sour sauce.",
    sizes: [
      { label: "Regular (12 pcs)", price: 6.75 }
    ]
  },
  {
    category: "Appetizers",
    name: "18. Chicken Wings (8)",
    spicy: false,
    description: "Eight crispy, golden-fried whole chicken wings seasoned to perfection.",
    ingredients: "Chicken wings, house seasoning, vegetable oil.",
    sizes: [
      { label: "Regular (8 pcs)", price: 10.45 }
    ]
  },
  {
    category: "Appetizers",
    name: "19. BBQ Spare Ribs (5)",
    spicy: false,
    description: "Five tender, slow-roasted pork spare ribs glazed in our sweet and smoky Chinese BBQ sauce.",
    ingredients: "Pork spare ribs, honey, hoisin sauce, soy sauce, five-spice.",
    sizes: [
      { label: "Regular (5 pcs)", price: 11.03 }
    ]
  },
  {
    category: "Appetizers",
    name: "20. Boneless Spare Ribs (S)",
    spicy: false,
    description: "Juicy slices of tender boneless roast pork basted in sweet red Chinese BBQ glaze.",
    ingredients: "Boneless pork, honey, hoisin sauce, soy sauce, five-spice.",
    sizes: [
      { label: "Small", price: 10.45 }
    ]
  },
  {
    category: "Appetizers",
    name: "21. Teriyaki Chicken (4)",
    spicy: false,
    description: "Four skewers of tender marinated white-meat chicken glazed in a sweet and savory teriyaki sauce.",
    ingredients: "Chicken breast, soy sauce, brown sugar, ginger, garlic.",
    sizes: [
      { label: "Regular (4 pcs)", price: 8.35 }
    ]
  },
  {
    category: "Appetizers",
    name: "22. Teriyaki Beef (4)",
    available: false,
    spicy: false,
    description: "Four skewers of marinated tender beef glazed in our signature sweet-savory teriyaki sauce.",
    ingredients: "Beef, soy sauce, brown sugar, ginger, garlic.",
    sizes: [
      { label: "Regular (4 pcs)", price: 8.67 }
    ]
  },
  {
    category: "Appetizers",
    name: "23. Fantail Shrimp (6)",
    spicy: false,
    description: "Six butterflied jumbo shrimp coated in a light, crispy golden batter.",
    ingredients: "Jumbo shrimp, flour batter, breadcrumbs, vegetable oil.",
    sizes: [
      { label: "Regular (6 pcs)", price: 8.77 }
    ]
  },
  {
    category: "Appetizers",
    name: "24. Pu Pu Platter (For 2)",
    spicy: false,
    description: "A generous sampler for two featuring 2 Shrimp Rolls, 2 Fantail Shrimp, 2 Teriyaki Beef, 2 BBQ Spare Ribs, 2 Chicken Wings, and 2 Crab Rangoons.",
    ingredients: "Shrimp rolls, fantail shrimp, teriyaki beef, BBQ spare ribs, chicken wings, crab rangoon.",
    sizes: [
      { label: "For 2", price: 17.59 }
    ]
  },
  {
    category: "Appetizers",
    name: "25. Cheese Steak Roll (1)",
    spicy: false,
    description: "Crispy golden-fried roll stuffed with savory shaved steak, melted American cheese, and sautéed onions.",
    ingredients: "Shaved beef, American cheese, onions, crispy wheat wrapper.",
    sizes: [
      { label: "Regular (1 pc)", price: 3.25 }
    ]
  },
  {
    category: "Appetizers",
    name: "26. Sesame Balls (6)",
    spicy: false,
    description: "Six warm, chewy golden glutinous rice balls coated in toasted sesame seeds with a sweet red bean filling.",
    ingredients: "Glutinous rice flour, sweet red bean paste, sesame seeds, sugar.",
    sizes: [
      { label: "Regular (6 pcs)", price: 5.75 }
    ]
  },
  {
    category: "Appetizers",
    name: "27. Fortune Cookies",
    spicy: false,
    description: "Crisp, vanilla-flavored golden fortune cookies—available in a 25-piece party pack or a 350-piece bulk box.",
    ingredients: "Wheat flour, sugar, vanilla, vegetable oil.",
    sizes: [
      { label: "25 pc", price: 2.50 },
      { label: "350 pc", price: 24.95 }
    ]
  },
  // =========================== FRIED RICE (8 ITEMS) ===========================
  {
    category: "Fried Rice",
    name: "28. Plain Fried Rice",
    spicy: false,
    description: "Classic wok-fried rice seasoned with savory soy sauce and a touch of sesame oil.",
    ingredients: "White rice, soy sauce, vegetable oil, touch of sesame oil.",
    sizes: [
      { label: "Sm.", price: 4.68 },
      { label: "Lg.", price: 8.14 }
    ]
  },
  {
    category: "Fried Rice",
    name: "29. Vegetable Fried Rice",
    spicy: false,
    description: "Wok-tossed rice stir-fried with egg, broccoli, carrots, peas, bean sprouts, and green onions.",
    ingredients: "White rice, eggs, broccoli, carrots, peas, bean sprouts, green onions, soy sauce.",
    sizes: [
      { label: "Sm.", price: 7.25 },
      { label: "Lg.", price: 10.24 }
    ]
  },
  {
    category: "Fried Rice",
    name: "30. Chicken Fried Rice",
    spicy: false,
    description: "Tender white-meat chicken stir-fried with fluffy rice, scrambled egg, peas, carrots, and scallions.",
    ingredients: "Chicken breast, white rice, eggs, peas, carrots, green onions, soy sauce.",
    sizes: [
      { label: "Sm.", price: 7.50 },
      { label: "Lg.", price: 10.50 }
    ]
  },
  {
    category: "Fried Rice",
    name: "31. Pork Fried Rice",
    spicy: false,
    description: "Savory diced roast pork wok-tossed with seasoned rice, scrambled egg, peas, carrots, and scallions.",
    ingredients: "Roast pork, white rice, eggs, peas, carrots, green onions, soy sauce.",
    sizes: [
      { label: "Sm.", price: 7.50 },
      { label: "Lg.", price: 10.50 }
    ]
  },
  {
    category: "Fried Rice",
    name: "32. Shrimp Fried Rice",
    spicy: false,
    description: "Plump, tender shrimp stir-fried with golden egg fried rice, peas, carrots, and fresh scallions.",
    ingredients: "Shrimp, white rice, eggs, peas, carrots, green onions, soy sauce.",
    sizes: [
      { label: "Sm.", price: 7.95 },
      { label: "Lg.", price: 11.50 }
    ]
  },
  {
    category: "Fried Rice",
    name: "33. Beef Fried Rice",
    spicy: false,
    description: "Tender sliced beef wok-seared with seasoned fried rice, egg, peas, carrots, and green onions.",
    ingredients: "Beef, white rice, eggs, peas, carrots, green onions, soy sauce.",
    sizes: [
      { label: "Sm.", price: 7.95 },
      { label: "Lg.", price: 11.50 }
    ]
  },
  {
    category: "Fried Rice",
    name: "34. House Special Fried Rice",
    spicy: false,
    description: "A hearty combination of shrimp, chicken, and roast pork stir-fried with egg fried rice and mixed vegetables.",
    ingredients: "Shrimp, chicken, roast pork, white rice, eggs, peas, carrots, green onions, soy sauce.",
    sizes: [
      { label: "Sm.", price: 7.99 },
      { label: "Lg.", price: 12.08 }
    ]
  },
  {
    category: "Fried Rice",
    name: "35. Young Chow Fried Rice",
    spicy: false,
    description: "Traditional Cantonese-style light golden fried rice tossed with shrimp, roast pork, eggs, peas, and crisp scallions.",
    ingredients: "Shrimp, roast pork, white rice, eggs, peas, green onions, light seasoning.",
    sizes: [
      { label: "Qt.", price: 12.08 }
    ]
  },
  // =========================== LO MEIN (7 ITEMS) ===========================
  {
    category: "Lo Mein",
    name: "36. Plain Lo Mein",
    spicy: false,
    description: "Soft, chewy wheat egg noodles wok-tossed in our savory brown garlic-soy sauce.",
    ingredients: "Lo mein egg noodles, soy sauce, oyster sauce, sesame oil.",
    sizes: [
      { label: "Sm.", price: 6.04 },
      { label: "Lg.", price: 9.19 }
    ]
  },
  {
    category: "Lo Mein",
    name: "37. Vegetable Lo Mein",
    spicy: false,
    description: "Soft egg noodles stir-fried with broccoli, carrots, snow peas, napa cabbage, mushrooms, and bean sprouts in savory brown sauce.",
    ingredients: "Lo mein egg noodles, broccoli, carrots, snow peas, napa cabbage, mushrooms, bean sprouts, soy sauce.",
    sizes: [
      { label: "Sm.", price: 7.99 },
      { label: "Lg.", price: 10.77 }
    ]
  },
  {
    category: "Lo Mein",
    name: "38. Chicken Lo Mein",
    spicy: false,
    description: "Tender sliced white-meat chicken wok-tossed with soft egg noodles, crisp vegetables, and rich savory brown sauce.",
    ingredients: "Chicken breast, lo mein egg noodles, cabbage, carrots, onions, bean sprouts, savory brown sauce.",
    sizes: [
      { label: "Sm.", price: 8.35 },
      { label: "Lg.", price: 12.13 }
    ]
  },
  {
    category: "Lo Mein",
    name: "39. Pork Lo Mein",
    spicy: false,
    description: "Savory strips of roast pork stir-fried with soft lo mein noodles, shredded cabbage, carrots, and scallions.",
    ingredients: "Roast pork, lo mein egg noodles, cabbage, carrots, onions, bean sprouts, savory brown sauce.",
    sizes: [
      { label: "Sm.", price: 8.35 },
      { label: "Lg.", price: 12.13 }
    ]
  },
  {
    category: "Lo Mein",
    name: "40. Shrimp Lo Mein",
    spicy: false,
    description: "Plump, tender shrimp wok-tossed with soft egg noodles and crisp Chinese vegetables in a savory garlic-soy glaze.",
    ingredients: "Shrimp, lo mein egg noodles, cabbage, carrots, onions, bean sprouts, savory brown sauce.",
    sizes: [
      { label: "Sm.", price: 8.98 },
      { label: "Lg.", price: 12.75 }
    ]
  },
  {
    category: "Lo Mein",
    name: "41. Beef Lo Mein",
    spicy: false,
    description: "Tender slices of flank steak stir-fried with soft lo mein noodles, mixed vegetables, and rich brown sauce.",
    ingredients: "Beef, lo mein egg noodles, cabbage, carrots, onions, bean sprouts, savory brown sauce.",
    sizes: [
      { label: "Sm.", price: 8.98 },
      { label: "Lg.", price: 12.75 }
    ]
  },
  {
    category: "Lo Mein",
    name: "42. House Special Lo Mein",
    spicy: false,
    description: "A generous combination of shrimp, tender chicken, and roast pork wok-tossed with soft egg noodles and fresh vegetables.",
    ingredients: "Shrimp, chicken, roast pork, lo mein egg noodles, cabbage, carrots, onions, bean sprouts, savory brown sauce.",
    sizes: [
      { label: "Sm.", price: 9.19 },
      { label: "Lg.", price: 12.99 }
    ]
  },
  // =========================== CHOW MEIN (6 ITEMS) ===========================
  {
    category: "Chow Mein",
    name: "43. Vegetable Chow Mein",
    spicy: false,
    description: "Crisp celery, napa cabbage, bean sprouts, carrots, and onions stir-fried in a light savory white sauce, served with steamed white rice and crispy fried noodles.",
    ingredients: "Celery, napa cabbage, bean sprouts, carrots, onions, white rice, crispy noodles.",
    sizes: [
      { label: "Qt.", price: 11.75 }
    ]
  },
  {
    category: "Chow Mein",
    name: "44. Chicken Chow Mein",
    spicy: false,
    description: "Tender white-meat chicken stir-fried with crisp celery, cabbage, and bean sprouts in a light savory sauce, served with steamed white rice and crispy noodles.",
    ingredients: "Chicken breast, celery, napa cabbage, bean sprouts, onions, white rice, crispy noodles.",
    sizes: [
      { label: "Qt.", price: 12.55 }
    ]
  },
  {
    category: "Chow Mein",
    name: "45. Pork Chow Mein",
    spicy: false,
    description: "Savory sliced roast pork wok-tossed with crisp celery, napa cabbage, and bean sprouts in light gravy, served with steamed white rice and crispy noodles.",
    ingredients: "Roast pork, celery, napa cabbage, bean sprouts, onions, white rice, crispy noodles.",
    sizes: [
      { label: "Qt.", price: 12.55 }
    ]
  },
  {
    category: "Chow Mein",
    name: "46. Beef Chow Mein",
    spicy: false,
    description: "Tender sliced beef stir-fried with crisp celery, cabbage, and bean sprouts in a rich savory sauce, served with steamed white rice and crispy noodles.",
    ingredients: "Beef, celery, napa cabbage, bean sprouts, onions, white rice, crispy noodles.",
    sizes: [
      { label: "Qt.", price: 13.39 }
    ]
  },
  {
    category: "Chow Mein",
    name: "47. Shrimp Chow Mein",
    spicy: false,
    description: "Plump shrimp stir-fried with crisp celery, napa cabbage, and bean sprouts in a delicate light sauce, served with steamed white rice and crispy noodles.",
    ingredients: "Shrimp, celery, napa cabbage, bean sprouts, onions, white rice, crispy noodles.",
    sizes: [
      { label: "Qt.", price: 13.39 }
    ]
  },
  {
    category: "Chow Mein",
    name: "48. House Special Chow Mein",
    spicy: false,
    description: "A hearty combination of shrimp, chicken, and roast pork stir-fried with crisp vegetables, served with steamed white rice and crispy fried noodles.",
    ingredients: "Shrimp, chicken, roast pork, celery, napa cabbage, bean sprouts, onions, white rice, crispy noodles.",
    sizes: [
      { label: "Qt.", price: 13.60 }
    ]
  },
  // =========================== CHOP SUEY (6 ITEMS) ===========================
  {
    category: "Chop Suey",
    name: "49. Vegetable Chop Suey",
    spicy: false,
    description: "Assorted fresh Chinese vegetables—celery, napa cabbage, bean sprouts, carrots, and mushrooms—stir-fried in a light savory white sauce, served with steamed white rice.",
    ingredients: "Celery, napa cabbage, bean sprouts, carrots, mushrooms, white rice.",
    sizes: [
      { label: "Qt.", price: 11.75 }
    ]
  },
  {
    category: "Chop Suey",
    name: "50. Chicken Chop Suey",
    spicy: false,
    description: "Tender sliced white-meat chicken wok-tossed with crisp celery, cabbage, bean sprouts, and mushrooms in a light white sauce, served with steamed white rice.",
    ingredients: "Chicken breast, celery, napa cabbage, bean sprouts, mushrooms, white rice.",
    sizes: [
      { label: "Qt.", price: 12.55 }
    ]
  },
  {
    category: "Chop Suey",
    name: "51. Pork Chop Suey",
    spicy: false,
    description: "Savory roast pork stir-fried with crisp celery, napa cabbage, bean sprouts, and mushrooms in a seasoned light sauce, served with steamed white rice.",
    ingredients: "Roast pork, celery, napa cabbage, bean sprouts, mushrooms, white rice.",
    sizes: [
      { label: "Qt.", price: 12.55 }
    ]
  },
  {
    category: "Chop Suey",
    name: "52. Shrimp Chop Suey",
    spicy: false,
    description: "Plump, tender shrimp wok-tossed with crisp celery, napa cabbage, bean sprouts, and mushrooms in a delicate white sauce, served with steamed white rice.",
    ingredients: "Shrimp, celery, napa cabbage, bean sprouts, mushrooms, white rice.",
    sizes: [
      { label: "Qt.", price: 13.39 }
    ]
  },
  {
    category: "Chop Suey",
    name: "53. Beef Chop Suey",
    spicy: false,
    description: "Tender sliced beef stir-fried with crisp celery, cabbage, bean sprouts, and mushrooms in a rich savory brown sauce, served with steamed white rice.",
    ingredients: "Beef, celery, napa cabbage, bean sprouts, mushrooms, savory brown sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 13.39 }
    ]
  },
  {
    category: "Chop Suey",
    name: "54. House Special Chop Suey",
    spicy: false,
    description: "A generous combination of shrimp, tender chicken, and roast pork stir-fried with crisp Chinese vegetables, served with steamed white rice.",
    ingredients: "Shrimp, chicken, roast pork, celery, napa cabbage, bean sprouts, mushrooms, white rice.",
    sizes: [
      { label: "Qt.", price: 13.60 }
    ]
  },
  // =========================== SWEET & SOUR (3 ITEMS) ===========================
  {
    category: "Sweet & Sour",
    name: "55. Sweet & Sour Chicken",
    spicy: false,
    description: "Crispy golden-battered white-meat chicken served with our tangy house sweet and sour sauce, pineapple, bell peppers, onions, and steamed white rice.",
    ingredients: "Chicken breast, flour batter, pineapple, bell peppers, onions, house sweet & sour sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 12.99 }
    ]
  },
  {
    category: "Sweet & Sour",
    name: "56. Sweet & Sour Pork",
    spicy: false,
    description: "Crispy golden-battered pork pieces served with sweet and tangy pineapple-pepper sauce and steamed white rice.",
    ingredients: "Pork, flour batter, pineapple, bell peppers, onions, house sweet & sour sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 12.55 }
    ]
  },
  {
    category: "Sweet & Sour",
    name: "57. Sweet & Sour Shrimp",
    spicy: false,
    description: "Crispy golden-fried shrimp paired with our classic tangy sweet and sour sauce, pineapple, bell peppers, onions, and steamed white rice.",
    ingredients: "Shrimp, flour batter, pineapple, bell peppers, onions, house sweet & sour sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 14.65 }
    ]
  },
  // ======================== EGG FOO YOUNG (6 ITEMS) ========================
  {
    category: "Egg Foo Young",
    name: "58. Chicken Egg Foo Young",
    spicy: false,
    description: "Golden pan-fried Chinese egg omelettes folded with tender white-meat chicken, bean sprouts, and onions, topped with savory brown gravy and served with white rice.",
    ingredients: "Chicken breast, eggs, bean sprouts, onions, napa cabbage, savory brown gravy, white rice.",
    sizes: [
      { label: "Regular", price: 13.34 }
    ]
  },
  {
    category: "Egg Foo Young",
    name: "59. Pork Egg Foo Young",
    spicy: false,
    description: "Savory Chinese-style egg patties loaded with roast pork, bean sprouts, and scallions, smothered in rich brown gravy and served with white rice.",
    ingredients: "Roast pork, eggs, bean sprouts, onions, napa cabbage, savory brown gravy, white rice.",
    sizes: [
      { label: "Regular", price: 13.34 }
    ]
  },
  {
    category: "Egg Foo Young",
    name: "60. Vegetable Egg Foo Young",
    spicy: false,
    description: "Fluffy golden egg omelettes packed with crisp seasonal vegetables and bean sprouts, served with rich brown gravy and steamed white rice.",
    ingredients: "Eggs, broccoli, carrots, snow peas, bean sprouts, onions, savory brown gravy, white rice.",
    sizes: [
      { label: "Regular", price: 13.34 }
    ]
  },
  {
    category: "Egg Foo Young",
    name: "61. Beef Egg Foo Young",
    spicy: false,
    description: "Hearty Chinese egg patties filled with tender sliced beef, bean sprouts, and onions, topped with savory brown gravy and served with white rice.",
    ingredients: "Beef, eggs, bean sprouts, onions, napa cabbage, savory brown gravy, white rice.",
    sizes: [
      { label: "Regular", price: 13.55 }
    ]
  },
  {
    category: "Egg Foo Young",
    name: "62. Shrimp Egg Foo Young",
    spicy: false,
    description: "Golden pan-fried egg omelettes studded with plump shrimp, bean sprouts, and scallions, served with savory brown gravy and steamed white rice.",
    ingredients: "Shrimp, eggs, bean sprouts, onions, napa cabbage, savory brown gravy, white rice.",
    sizes: [
      { label: "Regular", price: 13.55 }
    ]
  },
  {
    category: "Egg Foo Young",
    name: "63. House Special Egg Foo Young",
    spicy: false,
    description: "Our signature Chinese egg omelettes loaded with shrimp, chicken, roast pork, and crisp vegetables, topped with savory brown gravy and served with white rice.",
    ingredients: "Shrimp, chicken, roast pork, eggs, bean sprouts, onions, savory brown gravy, white rice.",
    sizes: [
      { label: "Regular", price: 13.87 }
    ]
  },
  // =========================== VEGETARIAN (7 ITEMS) ===========================
  {
    category: "Vegetarian",
    name: "64. Sautéed Mixed Vegetables",
    spicy: false,
    description: "Fresh broccoli, carrots, snow peas, napa cabbage, mushrooms, and baby corn wok-tossed in a light savory garlic sauce, served with white rice.",
    ingredients: "Broccoli, carrots, snow peas, napa cabbage, mushrooms, baby corn, garlic, white rice.",
    sizes: [
      { label: "Qt.", price: 12.59 }
    ]
  },
  {
    category: "Vegetarian",
    name: "65. Broccoli w. Garlic Sauce",
    spicy: true,
    description: "Crisp fresh broccoli florets tossed in our bold, sweet, tangy, and spicy Szechuan garlic sauce, served with steamed white rice.",
    ingredients: "Broccoli, garlic, ginger, chili paste, soy sauce, vinegar, white rice.",
    sizes: [
      { label: "Qt.", price: 12.59 }
    ]
  },
  {
    category: "Vegetarian",
    name: "66. Sautéed Broccoli",
    spicy: false,
    description: "Tender-crisp fresh broccoli florets stir-fried in a light, savory white garlic glaze, served with steamed white rice.",
    ingredients: "Broccoli, garlic, light white sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 12.59 }
    ]
  },
  {
    category: "Vegetarian",
    name: "67. Bean Curd Home Style",
    spicy: false,
    description: "Golden fried tofu triangles braised with fresh broccoli, carrots, mushrooms, snow peas, and bamboo shoots in rich brown sauce, served with white rice.",
    ingredients: "Fried tofu, broccoli, carrots, mushrooms, snow peas, bamboo shoots, brown sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 13.13 }
    ]
  },
  {
    category: "Vegetarian",
    name: "68. Ma Po Tofu",
    spicy: true,
    description: "Soft, silky cubes of tofu simmered in a fiery, aromatic Szechuan chili-bean and garlic sauce with scallions, served with steamed white rice.",
    ingredients: "Soft tofu, spicy chili bean paste, garlic, ginger, green onions, soy sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 13.13 }
    ]
  },
  {
    category: "Vegetarian",
    name: "69. Sautéed String Bean",
    spicy: false,
    description: "Crisp green string beans wok-blistered with savory minced garlic and light soy glaze, served with steamed white rice.",
    ingredients: "String beans, garlic, soy sauce, vegetable oil, white rice.",
    sizes: [
      { label: "Qt.", price: 13.13 }
    ]
  },
  {
    category: "Vegetarian",
    name: "70. Triple Green Jade",
    spicy: false,
    description: "A vibrant medley of fresh snow peas, broccoli, and crisp string beans stir-fried in a light white garlic sauce, served with steamed white rice.",
    ingredients: "Snow peas, broccoli, string beans, garlic, light white sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 13.13 }
    ]
  },
  // =========================== CHICKEN (11 ITEMS) ===========================
  {
    category: "Chicken",
    name: "71. Moo Goo Gai Pan",
    spicy: false,
    description: "Tender sliced white-meat chicken stir-fried with button mushrooms, snow peas, carrots, water chestnuts, and napa cabbage in a delicate white sauce, served with steamed white rice.",
    ingredients: "Chicken breast, mushrooms, snow peas, carrots, water chestnuts, napa cabbage, white sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  {
    category: "Chicken",
    name: "72. Chicken w. Cashew Nuts",
    spicy: false,
    description: "Diced white-meat chicken wok-tossed with roasted cashews, celery, carrots, water chestnuts, and baby corn in savory brown sauce, served with steamed white rice.",
    ingredients: "Chicken breast, cashew nuts, celery, carrots, water chestnuts, baby corn, brown sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  {
    category: "Chicken",
    name: "73. Chicken w. Broccoli",
    spicy: false,
    description: "Tender sliced chicken breast stir-fried with crisp fresh broccoli florets and carrots in our rich savory brown sauce, served with steamed white rice.",
    ingredients: "Chicken breast, broccoli, carrots, garlic, savory brown sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  {
    category: "Chicken",
    name: "74. Chicken w. Mixed Vegetables",
    spicy: false,
    description: "Sliced white-meat chicken stir-fried with broccoli, carrots, snow peas, mushrooms, baby corn, and napa cabbage in savory brown sauce, served with steamed white rice.",
    ingredients: "Chicken breast, broccoli, carrots, snow peas, mushrooms, baby corn, napa cabbage, brown sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  {
    category: "Chicken",
    name: "75. Chicken w. Snow Peas",
    available: false,
    spicy: false,
    description: "Tender sliced chicken breast wok-tossed with crisp snow peas, carrots, and water chestnuts in a light white garlic sauce, served with steamed white rice.",
    ingredients: "Chicken breast, snow peas, carrots, water chestnuts, garlic, white sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  {
    category: "Chicken",
    name: "76. Honey Garlic Chicken",
    spicy: false,
    description: "Crispy golden chunks of white-meat chicken glazed in a sweet and savory honey-garlic sauce, served with steamed white rice.",
    ingredients: "Chicken breast, honey, garlic, soy glaze, flour batter, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  {
    category: "Chicken",
    name: "77. Curry Chicken",
    spicy: true,
    description: "Sliced white-meat chicken simmered with onions, bell peppers, and carrots in a fragrant, mildly spicy golden curry sauce, served with steamed white rice.",
    ingredients: "Chicken breast, onions, bell peppers, carrots, yellow curry powder, coconut-chicken broth, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  {
    category: "Chicken",
    name: "78. Szechuan Chicken",
    spicy: true,
    description: "Sliced chicken breast stir-fried with shredded carrots, celery, bell peppers, and onions in a bold, spicy Szechuan chili sauce, served with steamed white rice.",
    ingredients: "Chicken breast, carrots, celery, bell peppers, onions, Szechuan chili sauce, garlic, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  {
    category: "Chicken",
    name: "79. Hunan Chicken",
    spicy: true,
    description: "Tender sliced chicken wok-tossed with broccoli, baby corn, mushrooms, carrots, and snow peas in a rich, spicy Hunan black-bean chili sauce, served with steamed white rice.",
    ingredients: "Chicken breast, broccoli, baby corn, mushrooms, carrots, snow peas, Hunan chili sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  {
    category: "Chicken",
    name: "80. Kung Pao Chicken",
    spicy: true,
    description: "Diced chicken breast stir-fried with roasted peanuts, celery, bell peppers, and dried red chili peppers in a savory-spicy Kung Pao glaze, served with steamed white rice.",
    ingredients: "Chicken breast, peanuts, celery, bell peppers, dried chili peppers, garlic, soy glaze, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  {
    category: "Chicken",
    name: "81. Chicken w. Garlic Sauce",
    spicy: true,
    description: "Sliced white-meat chicken stir-fried with broccoli, wood ear mushrooms, water chestnuts, and bell peppers in our sweet, tangy, and spicy garlic sauce, served with steamed white rice.",
    ingredients: "Chicken breast, broccoli, wood ear mushrooms, water chestnuts, bell peppers, spicy garlic sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  // =========================== PORK (5 ITEMS) ===========================
  {
    category: "Pork",
    name: "82. Roast Pork w. Cashew Nuts",
    spicy: false,
    description: "Savory sliced roast pork wok-tossed with roasted cashews, celery, carrots, water chestnuts, and baby corn in rich brown sauce, served with steamed white rice.",
    ingredients: "Roast pork, cashew nuts, celery, carrots, water chestnuts, baby corn, savory brown sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 13.75 }
    ]
  },
  {
    category: "Pork",
    name: "83. Roast Pork Mixed Vegetables",
    spicy: false,
    description: "Tender slices of roast pork stir-fried with fresh broccoli, carrots, snow peas, mushrooms, baby corn, and napa cabbage in savory brown sauce, served with white rice.",
    ingredients: "Roast pork, broccoli, carrots, snow peas, mushrooms, baby corn, napa cabbage, brown sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  {
    category: "Pork",
    name: "84. Pork w. Garlic Sauce",
    spicy: true,
    description: "Shredded roast pork stir-fried with broccoli, wood ear mushrooms, water chestnuts, and bell peppers in our sweet, tangy, and spicy garlic sauce, served with steamed white rice.",
    ingredients: "Roast pork, broccoli, wood ear mushrooms, water chestnuts, bell peppers, spicy garlic sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  {
    category: "Pork",
    name: "85. Hunan Pork",
    spicy: true,
    description: "Sliced roast pork wok-tossed with fresh broccoli, baby corn, mushrooms, carrots, and snow peas in a bold, spicy Hunan chili-bean sauce, served with steamed white rice.",
    ingredients: "Roast pork, broccoli, baby corn, mushrooms, carrots, snow peas, Hunan chili sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  {
    category: "Pork",
    name: "86. Szechuan Pork",
    spicy: true,
    description: "Shredded pork stir-fried with carrots, celery, bell peppers, and onions in a fiery, aromatic Szechuan chili sauce, served with steamed white rice.",
    ingredients: "Roast pork, carrots, celery, bell peppers, onions, Szechuan chili sauce, garlic, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  // =========================== BEEF (9 ITEMS) ===========================
  {
    category: "Beef",
    name: "87. Pepper Steak",
    spicy: false,
    description: "Tender sliced flank steak wok-seared with crisp green bell peppers and sweet white onions in a rich savory brown sauce, served with steamed white rice.",
    ingredients: "Beef, green bell peppers, onions, garlic, savory brown sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 15.25 }
    ]
  },
  {
    category: "Beef",
    name: "88. Beef w. Oyster Sauce",
    spicy: false,
    description: "Tender sliced beef stir-fried with mushrooms, carrots, water chestnuts, and scallions in a rich, savory Cantonese oyster glaze, served with steamed white rice.",
    ingredients: "Beef, mushrooms, carrots, water chestnuts, green onions, oyster sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 15.25 }
    ]
  },
  {
    category: "Beef",
    name: "89. Beef w. Broccoli",
    spicy: false,
    description: "Juicy slices of marinated beef wok-tossed with crisp fresh broccoli florets and carrots in our signature brown garlic-soy sauce, served with white rice.",
    ingredients: "Beef, broccoli, carrots, garlic, savory brown sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 15.25 }
    ]
  },
  {
    category: "Beef",
    name: "90. Beef w. Snow Peas",
    available: false,
    spicy: false,
    description: "Tender sliced beef stir-fried with crisp snow peas, water chestnuts, and carrots in a rich savory brown sauce, served with steamed white rice.",
    ingredients: "Beef, snow peas, water chestnuts, carrots, savory brown sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 15.25 }
    ]
  },
  {
    category: "Beef",
    name: "91. Beef w. Mixed Vegetables",
    spicy: false,
    description: "Sliced flank steak wok-tossed with fresh broccoli, carrots, snow peas, mushrooms, baby corn, and napa cabbage in savory brown sauce, served with white rice.",
    ingredients: "Beef, broccoli, carrots, snow peas, mushrooms, baby corn, napa cabbage, brown sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 15.25 }
    ]
  },
  {
    category: "Beef",
    name: "92. Hunan Beef",
    spicy: true,
    description: "Tender sliced beef stir-fried with broccoli, baby corn, mushrooms, carrots, and snow peas in a bold, spicy Hunan chili-bean sauce, served with steamed white rice.",
    ingredients: "Beef, broccoli, baby corn, mushrooms, carrots, snow peas, Hunan chili sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 15.25 }
    ]
  },
  {
    category: "Beef",
    name: "93. Szechuan Beef",
    spicy: true,
    description: "Sliced beef wok-seared with shredded carrots, celery, bell peppers, and onions in a fiery Szechuan chili sauce, served with steamed white rice.",
    ingredients: "Beef, carrots, celery, bell peppers, onions, Szechuan chili sauce, garlic, white rice.",
    sizes: [
      { label: "Qt.", price: 15.25 }
    ]
  },
  {
    category: "Beef",
    name: "94. Beef w. Garlic Sauce",
    spicy: true,
    description: "Tender sliced beef stir-fried with broccoli, wood ear mushrooms, water chestnuts, and bell peppers in our sweet, tangy, and spicy garlic sauce, served with white rice.",
    ingredients: "Beef, broccoli, wood ear mushrooms, water chestnuts, bell peppers, spicy garlic sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 15.25 }
    ]
  },
  {
    category: "Beef",
    name: "95. Mongolian Beef",
    spicy: true,
    description: "Tender slices of beef seared over high heat with fresh green scallions and white onions in a rich, savory-sweet, mildly spicy Mongolian glaze, served with white rice.",
    ingredients: "Beef, green onions, white onions, garlic, ginger, sweet-savory chili soy glaze, white rice.",
    sizes: [
      { label: "Qt.", price: 15.25 }
    ]
  },
  // =========================== SEAFOOD (10 ITEMS) ===========================
  {
    category: "Seafood",
    name: "96. Shrimp w. Lobster Sauce",
    spicy: false,
    description: "Plump jumbo shrimp simmered in a rich, velvety Cantonese egg-and-garlic white lobster sauce with peas, carrots, and water chestnuts, served with white rice.",
    ingredients: "Shrimp, eggs, peas, carrots, water chestnuts, garlic, savory white sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 15.28 }
    ]
  },
  {
    category: "Seafood",
    name: "97. Shrimp w. Cashew Nuts",
    spicy: false,
    description: "Tender jumbo shrimp wok-tossed with roasted cashews, celery, carrots, water chestnuts, and baby corn in a savory brown sauce, served with steamed white rice.",
    ingredients: "Shrimp, cashew nuts, celery, carrots, water chestnuts, baby corn, brown sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 15.28 }
    ]
  },
  {
    category: "Seafood",
    name: "98. Shrimp w. Mixed Vegetables",
    spicy: false,
    description: "Plump shrimp stir-fried with fresh broccoli, carrots, snow peas, mushrooms, baby corn, and napa cabbage in a light white garlic sauce, served with white rice.",
    ingredients: "Shrimp, broccoli, carrots, snow peas, mushrooms, baby corn, napa cabbage, white sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 15.28 }
    ]
  },
  {
    category: "Seafood",
    name: "99. Shrimp w. Black Bean Sauce",
    spicy: false,
    description: "Jumbo shrimp wok-tossed with bell peppers, onions, carrots, and mushrooms in a rich, aromatic fermented black bean and garlic sauce, served with white rice.",
    ingredients: "Shrimp, fermented black beans, bell peppers, onions, carrots, mushrooms, garlic, white rice.",
    sizes: [
      { label: "Qt.", price: 15.28 }
    ]
  },
  {
    category: "Seafood",
    name: "100. Scallops w. Black Bean Sauce",
    spicy: false,
    description: "Tender sea scallops stir-fried with bell peppers, onions, carrots, and mushrooms in a savory fermented black bean and garlic sauce, served with white rice.",
    ingredients: "Scallops, fermented black beans, bell peppers, onions, carrots, mushrooms, garlic, white rice.",
    sizes: [
      { label: "Qt.", price: 15.28 }
    ]
  },
  {
    category: "Seafood",
    name: "101. Szechuan Shrimp",
    spicy: true,
    description: "Plump shrimp wok-tossed with shredded carrots, celery, bell peppers, and onions in a bold, spicy Szechuan chili sauce, served with steamed white rice.",
    ingredients: "Shrimp, carrots, celery, bell peppers, onions, Szechuan chili sauce, garlic, white rice.",
    sizes: [
      { label: "Qt.", price: 15.28 }
    ]
  },
  {
    category: "Seafood",
    name: "102. Kung Pao Shrimp",
    spicy: true,
    description: "Tender shrimp stir-fried with roasted peanuts, celery, bell peppers, and dried chili peppers in a savory-spicy Kung Pao glaze, served with white rice.",
    ingredients: "Shrimp, peanuts, celery, bell peppers, dried chili peppers, garlic, soy glaze, white rice.",
    sizes: [
      { label: "Qt.", price: 15.28 }
    ]
  },
  {
    category: "Seafood",
    name: "103. Hunan Shrimp",
    spicy: true,
    description: "Jumbo shrimp wok-tossed with fresh broccoli, baby corn, mushrooms, carrots, and snow peas in a rich, spicy Hunan chili-bean sauce, served with white rice.",
    ingredients: "Shrimp, broccoli, baby corn, mushrooms, carrots, snow peas, Hunan chili sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 15.28 }
    ]
  },
  {
    category: "Seafood",
    name: "104. Shrimp w. Garlic Sauce",
    spicy: true,
    description: "Plump shrimp stir-fried with broccoli, wood ear mushrooms, water chestnuts, and bell peppers in our sweet, tangy, and spicy garlic sauce, served with white rice.",
    ingredients: "Shrimp, broccoli, wood ear mushrooms, water chestnuts, bell peppers, spicy garlic sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 15.28 }
    ]
  },
  {
    category: "Seafood",
    name: "105. Shrimp w. Broccoli",
    spicy: false,
    description: "Jumbo shrimp stir-fried with crisp fresh broccoli florets and carrots in a light, savory white garlic sauce, served with steamed white rice.",
    ingredients: "Shrimp, broccoli, carrots, garlic, light white sauce, white rice.",
    sizes: [
      { label: "Qt.", price: 15.28 }
    ]
  },
  // =========================== MEI FUN (6 ITEMS) ===========================
  {
    category: "Mei Fun",
    name: "106. Chicken Mei Fun",
    spicy: false,
    description: "Thin, delicate rice noodles stir-fried with tender white-meat chicken, scrambled egg, shredded cabbage, carrots, onions, and bean sprouts.",
    ingredients: "Chicken breast, thin rice noodles, eggs, cabbage, carrots, onions, bean sprouts, light soy seasoning.",
    sizes: [
      { label: "Qt.", price: 13.59 }
    ]
  },
  {
    category: "Mei Fun",
    name: "107. Pork Mei Fun",
    spicy: false,
    description: "Savory strips of roast pork wok-tossed with thin rice noodles, egg, crisp shredded cabbage, carrots, scallions, and bean sprouts.",
    ingredients: "Roast pork, thin rice noodles, eggs, cabbage, carrots, onions, bean sprouts, light soy seasoning.",
    sizes: [
      { label: "Qt.", price: 13.59 }
    ]
  },
  {
    category: "Mei Fun",
    name: "108. Beef Mei Fun",
    spicy: false,
    description: "Tender sliced beef stir-fried with thin angel-hair rice noodles, scrambled egg, shredded vegetables, and savory soy glaze.",
    ingredients: "Beef, thin rice noodles, eggs, cabbage, carrots, onions, bean sprouts, savory soy seasoning.",
    sizes: [
      { label: "Qt.", price: 13.87 }
    ]
  },
  {
    category: "Mei Fun",
    name: "109. Shrimp Mei Fun",
    spicy: false,
    description: "Plump, tender shrimp wok-tossed with thin rice noodles, scrambled egg, crisp cabbage, carrots, and bean sprouts.",
    ingredients: "Shrimp, thin rice noodles, eggs, cabbage, carrots, onions, bean sprouts, light soy seasoning.",
    sizes: [
      { label: "Qt.", price: 13.87 }
    ]
  },
  {
    category: "Mei Fun",
    name: "110. House Special Mei Fun",
    spicy: false,
    description: "A hearty combination of shrimp, chicken, and roast pork stir-fried with thin rice noodles, egg, and crisp mixed vegetables.",
    ingredients: "Shrimp, chicken, roast pork, thin rice noodles, eggs, cabbage, carrots, onions, bean sprouts.",
    sizes: [
      { label: "Qt.", price: 14.39 }
    ]
  },
  {
    category: "Mei Fun",
    name: "111. Singapore Mei Fun",
    spicy: true,
    description: "Thin rice noodles wok-tossed with shrimp, roast pork, egg, and crisp vegetables in a fragrant, mildly spicy golden curry seasoning.",
    ingredients: "Shrimp, roast pork, thin rice noodles, eggs, cabbage, carrots, onions, bean sprouts, yellow curry powder.",
    sizes: [
      { label: "Qt.", price: 14.39 }
    ]
  },
  // =========================== DIET SPECIAL (4 ITEMS) ===========================
  {
    category: "Diet Special",
    name: "D1. Steamed Mixed Vegetable",
    spicy: false,
    description: "Fresh broccoli, carrots, snow peas, napa cabbage, mushrooms, and baby corn gently steamed without oil or salt, served with steamed white rice and your choice of sauce on the side.",
    ingredients: "Broccoli, carrots, snow peas, napa cabbage, mushrooms, baby corn, white rice.",
    sizes: [
      { label: "Qt.", price: 12.59 }
    ]
  },
  {
    category: "Diet Special",
    name: "D2. Steamed Chicken w. Broccoli",
    spicy: false,
    description: "Tender sliced white-meat chicken and crisp fresh broccoli florets gently steamed without oil, served with steamed white rice and house sauce on the side.",
    ingredients: "Chicken breast, broccoli, carrots, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  {
    category: "Diet Special",
    name: "D3. Steamed Chicken w. Mixed Vegetable",
    spicy: false,
    description: "Sliced white-meat chicken steamed with fresh broccoli, carrots, snow peas, mushrooms, baby corn, and napa cabbage, served with white rice and sauce on the side.",
    ingredients: "Chicken breast, broccoli, carrots, snow peas, mushrooms, baby corn, napa cabbage, white rice.",
    sizes: [
      { label: "Qt.", price: 13.64 }
    ]
  },
  {
    category: "Diet Special",
    name: "D4. Steamed Shrimp w. Mixed Vegetable",
    spicy: false,
    description: "Plump jumbo shrimp steamed with fresh broccoli, carrots, snow peas, mushrooms, baby corn, and napa cabbage, served with steamed white rice and sauce on the side.",
    ingredients: "Shrimp, broccoli, carrots, snow peas, mushrooms, baby corn, napa cabbage, white rice.",
    sizes: [
      { label: "Qt.", price: 15.28 }
    ]
  },
  // =========================== COMBINATION DINNER (42 ITEMS) ===========================
  {
    category: "Combination Dinner",
    name: "C1. General Tso's Chicken",
    spicy: true,
    description: "Crispy chunks of white-meat chicken tossed in our sweet, savory, and spicy garlic-ginger glaze with broccoli, served with pork fried rice and your choice of egg roll, soup, or soda.",
    ingredients: "Chicken breast, broccoli, dried chili peppers, garlic, ginger, soy glaze, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C2. Sesame Chicken",
    spicy: false,
    description: "Crispy golden white-meat chicken glazed in a sweet and savory brown sesame sauce topped with toasted sesame seeds, served with pork fried rice and your choice of side.",
    ingredients: "Chicken breast, sesame seeds, sweet-savory brown glaze, broccoli, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C3. Sweet & Sour Chicken",
    spicy: false,
    description: "Crispy golden-battered chicken breast with tangy pineapple-pepper sweet & sour sauce, served with pork fried rice and your choice of egg roll, soup, or soda.",
    ingredients: "Chicken breast, flour batter, pineapple, bell peppers, onions, sweet & sour sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C4. Chicken w. Broccoli",
    spicy: false,
    description: "Tender sliced chicken breast stir-fried with crisp broccoli florets in savory brown sauce, served with pork fried rice and your choice of egg roll, soup, or soda.",
    ingredients: "Chicken breast, broccoli, carrots, garlic, savory brown sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C5. Chicken w. Cashew Nuts",
    spicy: false,
    description: "Diced white-meat chicken wok-tossed with roasted cashews, celery, carrots, and water chestnuts in brown sauce, served with pork fried rice and your choice of side.",
    ingredients: "Chicken breast, cashew nuts, celery, carrots, water chestnuts, brown sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C6. Kung Pao Chicken",
    spicy: true,
    description: "Diced chicken breast stir-fried with roasted peanuts, celery, bell peppers, and dried red chili peppers, served with pork fried rice and your choice of side.",
    ingredients: "Chicken breast, peanuts, celery, bell peppers, dried chili peppers, soy glaze, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C7. Chicken w. Garlic Sauce",
    spicy: true,
    description: "Sliced white-meat chicken stir-fried with broccoli, wood ear mushrooms, and water chestnuts in sweet-spicy garlic sauce, served with pork fried rice and choice of side.",
    ingredients: "Chicken breast, broccoli, wood ear mushrooms, water chestnuts, spicy garlic sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C8. Curry Chicken",
    spicy: true,
    description: "Sliced chicken breast simmered with onions, bell peppers, and carrots in fragrant golden curry sauce, served with pork fried rice and your choice of side.",
    ingredients: "Chicken breast, onions, bell peppers, carrots, yellow curry powder, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C9. Bonbon Chicken",
    spicy: false,
    description: "Crispy golden white-meat chicken served in our house sweet and savory signature glaze, paired with pork fried rice and your choice of egg roll, soup, or soda.",
    ingredients: "Chicken breast, crispy batter, house sweet-savory sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C10. Shrimp w. Garlic Sauce",
    spicy: true,
    description: "Plump shrimp stir-fried with broccoli, wood ear mushrooms, and water chestnuts in sweet-spicy garlic sauce, served with pork fried rice and your choice of side.",
    ingredients: "Shrimp, broccoli, wood ear mushrooms, water chestnuts, spicy garlic sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C11. Shrimp w. Broccoli",
    spicy: false,
    description: "Jumbo shrimp wok-tossed with crisp broccoli florets and carrots in light savory white garlic sauce, served with pork fried rice and your choice of side.",
    ingredients: "Shrimp, broccoli, carrots, garlic, white sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C12. Shrimp with Cashew Nuts",
    spicy: false,
    description: "Tender shrimp stir-fried with roasted cashews, celery, carrots, and water chestnuts in brown sauce, served with pork fried rice and your choice of side.",
    ingredients: "Shrimp, cashew nuts, celery, carrots, water chestnuts, brown sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C13. Shrimp w. Lobster Sauce",
    spicy: false,
    description: "Plump shrimp simmered in velvety Cantonese egg-and-garlic white lobster sauce with peas and carrots, served with pork fried rice and your choice of side.",
    ingredients: "Shrimp, eggs, peas, carrots, garlic, white lobster sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C14. Shrimp w. Vegetables",
    spicy: false,
    description: "Tender shrimp wok-tossed with broccoli, carrots, snow peas, mushrooms, and baby corn in light garlic sauce, served with pork fried rice and your choice of side.",
    ingredients: "Shrimp, broccoli, carrots, snow peas, mushrooms, baby corn, white sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C15. Sweet & Sour Shrimp",
    spicy: false,
    description: "Crispy golden-fried shrimp with tangy pineapple-pepper sweet & sour sauce, served with pork fried rice and your choice of egg roll, soup, or soda.",
    ingredients: "Shrimp, flour batter, pineapple, bell peppers, onions, sweet & sour sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C16. Shrimp w. Snow Peas",
    available: false,
    spicy: false,
    description: "Plump shrimp stir-fried with crisp snow peas and carrots in light garlic white sauce, served with pork fried rice and your choice of egg roll, soup, or soda.",
    ingredients: "Shrimp, snow peas, carrots, garlic, white sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C17. Chicken Chow Mein",
    spicy: false,
    description: "Tender white-meat chicken stir-fried with crisp celery, cabbage, and bean sprouts, served with pork fried rice, crispy noodles, and your choice of side.",
    ingredients: "Chicken breast, celery, napa cabbage, bean sprouts, crispy noodles, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C18. Pork Chow Mein",
    spicy: false,
    description: "Savory sliced roast pork wok-tossed with crisp celery, cabbage, and bean sprouts, served with pork fried rice, crispy noodles, and your choice of side.",
    ingredients: "Roast pork, celery, napa cabbage, bean sprouts, crispy noodles, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C19. Beef Chow Mein",
    spicy: false,
    description: "Tender sliced beef stir-fried with crisp celery, cabbage, and bean sprouts, served with pork fried rice, crispy noodles, and your choice of side.",
    ingredients: "Beef, celery, napa cabbage, bean sprouts, crispy noodles, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C20. Shrimp Chow Mein",
    spicy: false,
    description: "Plump shrimp wok-tossed with crisp celery, cabbage, and bean sprouts, served with pork fried rice, crispy noodles, and your choice of side.",
    ingredients: "Shrimp, celery, napa cabbage, bean sprouts, crispy noodles, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C21. Chicken Lo Mein",
    spicy: false,
    description: "Tender sliced white-meat chicken wok-tossed with soft egg noodles and crisp vegetables, served with pork fried rice and your choice of egg roll, soup, or soda.",
    ingredients: "Chicken breast, lo mein egg noodles, cabbage, carrots, onions, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C22. Pork Lo Mein",
    spicy: false,
    description: "Savory strips of roast pork stir-fried with soft egg noodles and crisp vegetables, served with pork fried rice and your choice of egg roll, soup, or soda.",
    ingredients: "Roast pork, lo mein egg noodles, cabbage, carrots, onions, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C23. Beef Lo Mein",
    spicy: false,
    description: "Tender sliced beef wok-tossed with soft egg noodles and crisp vegetables, served with pork fried rice and your choice of egg roll, soup, or soda.",
    ingredients: "Beef, lo mein egg noodles, cabbage, carrots, onions, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C24. Shrimp Lo Mein",
    spicy: false,
    description: "Plump shrimp stir-fried with soft egg noodles and crisp vegetables, served with pork fried rice and your choice of egg roll, soup, or soda.",
    ingredients: "Shrimp, lo mein egg noodles, cabbage, carrots, onions, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C25. Chicken Egg Foo Young",
    spicy: false,
    description: "Golden pan-fried Chinese egg omelettes folded with tender white-meat chicken and bean sprouts, topped with brown gravy and served with pork fried rice and your choice of side.",
    ingredients: "Chicken breast, eggs, bean sprouts, onions, savory brown gravy, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C26. Pork Egg Foo Young",
    spicy: false,
    description: "Savory Chinese-style egg patties loaded with roast pork and bean sprouts, smothered in rich brown gravy and served with pork fried rice and your choice of side.",
    ingredients: "Roast pork, eggs, bean sprouts, onions, savory brown gravy, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C27. Beef Egg Foo Young",
    spicy: false,
    description: "Hearty Chinese egg patties filled with tender sliced beef and bean sprouts, topped with savory brown gravy and served with pork fried rice and your choice of side.",
    ingredients: "Beef, eggs, bean sprouts, onions, savory brown gravy, pork fried rice.",
    sizes: [{ label: "Combo", price: 13.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C28. Shrimp Egg Foo Young",
    spicy: false,
    description: "Golden pan-fried egg omelettes studded with plump shrimp and bean sprouts, served with savory brown gravy, pork fried rice, and your choice of egg roll, soup, or soda.",
    ingredients: "Shrimp, eggs, bean sprouts, onions, savory brown gravy, pork fried rice.",
    sizes: [{ label: "Combo", price: 13.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C29. Beef w. Broccoli",
    spicy: false,
    description: "Juicy slices of marinated beef wok-tossed with crisp broccoli florets in our signature brown garlic-soy sauce, served with pork fried rice and your choice of side.",
    ingredients: "Beef, broccoli, carrots, garlic, savory brown sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C30. Pepper Steak w. Onions",
    spicy: false,
    description: "Tender sliced flank steak wok-seared with crisp green bell peppers and sweet white onions in savory brown sauce, served with pork fried rice and your choice of side.",
    ingredients: "Beef, green bell peppers, onions, garlic, savory brown sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C31. Beef w. Vegetables",
    spicy: false,
    description: "Sliced flank steak wok-tossed with broccoli, carrots, snow peas, mushrooms, and baby corn in savory brown sauce, served with pork fried rice and your choice of side.",
    ingredients: "Beef, broccoli, carrots, snow peas, mushrooms, baby corn, brown sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C32. Szechuan Beef",
    spicy: true,
    description: "Sliced beef wok-seared with shredded carrots, celery, bell peppers, and onions in a fiery Szechuan chili sauce, served with pork fried rice and your choice of side.",
    ingredients: "Beef, carrots, celery, bell peppers, onions, Szechuan chili sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C33. Mongolian Beef",
    spicy: true,
    description: "Tender slices of beef seared with fresh green scallions and white onions in a savory-sweet, mildly spicy Mongolian glaze, served with pork fried rice and choice of side.",
    ingredients: "Beef, green onions, white onions, garlic, ginger, chili soy glaze, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C34. Beef w. Snow Peas",
    available: false,
    spicy: false,
    description: "Tender sliced beef stir-fried with crisp snow peas and carrots in rich savory brown sauce, served with pork fried rice and your choice of egg roll, soup, or soda.",
    ingredients: "Beef, snow peas, carrots, savory brown sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C35. Beef w. Garlic Sauce",
    spicy: true,
    description: "Tender sliced beef stir-fried with broccoli, wood ear mushrooms, and water chestnuts in sweet-spicy garlic sauce, served with pork fried rice and your choice of side.",
    ingredients: "Beef, broccoli, wood ear mushrooms, water chestnuts, spicy garlic sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C36. Pork w. Garlic Sauce",
    spicy: true,
    description: "Shredded roast pork stir-fried with broccoli, wood ear mushrooms, and water chestnuts in sweet-spicy garlic sauce, served with pork fried rice and your choice of side.",
    ingredients: "Roast pork, broccoli, wood ear mushrooms, water chestnuts, spicy garlic sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C37. Pork w. Vegetables",
    spicy: false,
    description: "Tender slices of roast pork stir-fried with broccoli, carrots, snow peas, mushrooms, and baby corn in savory brown sauce, served with pork fried rice and choice of side.",
    ingredients: "Roast pork, broccoli, carrots, snow peas, mushrooms, baby corn, brown sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C38. Szechuan Pork",
    spicy: true,
    description: "Shredded pork stir-fried with carrots, celery, bell peppers, and onions in a fiery, aromatic Szechuan chili sauce, served with pork fried rice and your choice of side.",
    ingredients: "Roast pork, carrots, celery, bell peppers, onions, Szechuan chili sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C39. Boneless Ribs",
    spicy: false,
    description: "Juicy slices of tender boneless roast pork glazed in sweet red Chinese BBQ sauce, served with pork fried rice and your choice of egg roll, soup, or soda.",
    ingredients: "Boneless pork, honey, hoisin sauce, soy sauce, five-spice, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C40. Chicken Wings",
    spicy: false,
    description: "Crispy golden-fried whole chicken wings seasoned to perfection, served with pork fried rice and your choice of egg roll, soup, or soda.",
    ingredients: "Chicken wings, house seasoning, pork fried rice.",
    sizes: [{ label: "Combo", price: 12.13 }]
  },
  {
    category: "Combination Dinner",
    name: "C41. Sweet & Sour Pork",
    spicy: false,
    description: "Crispy golden-battered pork pieces with tangy pineapple-pepper sweet & sour sauce, served with pork fried rice and your choice of egg roll, soup, or soda.",
    ingredients: "Pork, flour batter, pineapple, bell peppers, onions, sweet & sour sauce, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  {
    category: "Combination Dinner",
    name: "C42. Vegetable Delight",
    spicy: false,
    description: "Assorted fresh Chinese vegetables stir-fried in a light savory garlic sauce, served with pork fried rice and your choice of egg roll, soup, or soda.",
    ingredients: "Broccoli, carrots, snow peas, napa cabbage, mushrooms, baby corn, pork fried rice.",
    sizes: [{ label: "Combo", price: 11.82 }]
  },
  // =========================== CHEF'S SPECIAL (17 ITEMS) ===========================
  {
    category: "Chef's Special",
    name: "S1. General Tso's Chicken",
    spicy: true,
    description: "Chunks of chicken lightly fried until crispy and tossed in our chef's sweet, savory, and spicy golden sauce with steamed broccoli and white rice.",
    ingredients: "Chicken breast, broccoli, dried chili peppers, garlic, ginger, house golden soy glaze, white rice.",
    sizes: [{ label: "Regular", price: 14.65 }]
  },
  {
    category: "Chef's Special",
    name: "S2. Sesame Chicken",
    spicy: false,
    description: "Chunks of chicken lightly fried and glazed in our chef's special sweet-savory sesame sauce, topped with toasted sesame seeds and served with white rice.",
    ingredients: "Chicken breast, sesame seeds, sweet-savory brown glaze, broccoli, white rice.",
    sizes: [{ label: "Regular", price: 14.65 }]
  },
  {
    category: "Chef's Special",
    name: "S3. Orange Chicken",
    spicy: true,
    description: "Chunks of white-meat chicken deep-fried until golden and tossed in a zesty, sweet-spicy orange peel sauce, served with steamed white rice.",
    ingredients: "Chicken breast, dried orange peel, chili peppers, garlic, ginger, sweet-tangy glaze, white rice.",
    sizes: [{ label: "Regular", price: 15.23 }]
  },
  {
    category: "Chef's Special",
    name: "S4. Lemon Chicken",
    spicy: false,
    description: "Slices of chicken fried crispy and glazed in a bright, tangy-sweet fresh lemon sauce, served with steamed white rice.",
    ingredients: "Chicken breast, fresh lemon juice, sugar, light citrus glaze, white rice.",
    sizes: [{ label: "Regular", price: 14.70 }]
  },
  {
    category: "Chef's Special",
    name: "S5. Sesame Shrimp",
    spicy: false,
    description: "Crispy golden jumbo shrimp tossed in our sweet and savory chef's sesame glaze and sprinkled with toasted sesame seeds, served with white rice.",
    ingredients: "Jumbo shrimp, sesame seeds, sweet-savory brown glaze, broccoli, white rice.",
    sizes: [{ label: "Regular", price: 17.07 }]
  },
  {
    category: "Chef's Special",
    name: "S6. Beef and Scallop",
    spicy: false,
    description: "Tender sliced beef and sea scallops stir-fried with assorted fresh Chinese vegetables in rich savory brown sauce, served with white rice.",
    ingredients: "Beef, sea scallops, broccoli, carrots, snow peas, mushrooms, baby corn, brown sauce, white rice.",
    sizes: [{ label: "Regular", price: 17.50 }]
  },
  {
    category: "Chef's Special",
    name: "S7. Happy Family",
    spicy: false,
    description: "A deluxe medley of lobster, chicken, jumbo shrimp, beef, roast pork, and scallops stir-fried with mixed Chinese vegetables in rich brown sauce, served with white rice.",
    ingredients: "Lobster, chicken, shrimp, beef, roast pork, scallops, mixed vegetables, savory brown sauce, white rice.",
    sizes: [{ label: "Regular", price: 18.25 }]
  },
  {
    category: "Chef's Special",
    name: "S8. Seafood Delight",
    spicy: false,
    description: "Lobster meat, jumbo shrimp, sea scallops, and crabmeat simmered with garden-fresh Chinese vegetables in a delicate white sauce, served with white rice.",
    ingredients: "Lobster, shrimp, sea scallops, crabmeat, broccoli, snow peas, carrots, mushrooms, white sauce, white rice.",
    sizes: [{ label: "Regular", price: 18.43 }]
  },
  {
    category: "Chef's Special",
    name: "S9. Dragon and Phoenix",
    spicy: true,
    description: "Two classics on one platter: spicy General Tso's chicken paired alongside jumbo shrimp with mixed Chinese vegetables, served with steamed white rice.",
    ingredients: "Chicken breast, jumbo shrimp, broccoli, carrots, snow peas, mushrooms, General Tso's glaze, white rice.",
    sizes: [{ label: "Regular", price: 16.75 }]
  },
  {
    category: "Chef's Special",
    name: "S10. Sesame Beef",
    spicy: false,
    description: "Crispy golden strips of tender beef glazed in our sweet and savory chef's sesame sauce and topped with toasted sesame seeds, served with white rice.",
    ingredients: "Beef, sesame seeds, sweet-savory brown glaze, broccoli, white rice.",
    sizes: [{ label: "Regular", price: 17.07 }]
  },
  {
    category: "Chef's Special",
    name: "S11. Orange Beef",
    spicy: true,
    description: "Chunks of tender beef deep-fried until golden and tossed in a fragrant, zesty, and mildly spicy orange peel glaze, served with steamed white rice.",
    ingredients: "Beef, dried orange peel, chili peppers, garlic, ginger, sweet-tangy glaze, white rice.",
    sizes: [{ label: "Regular", price: 17.07 }]
  },
  {
    category: "Chef's Special",
    name: "S12. Four Seasons",
    spicy: false,
    description: "Jumbo shrimp, sliced white-meat chicken, tender beef, and roast pork stir-fried with chef's mixed vegetables in savory brown sauce, served with white rice.",
    ingredients: "Jumbo shrimp, chicken, beef, roast pork, broccoli, carrots, snow peas, mushrooms, brown sauce, white rice.",
    sizes: [{ label: "Regular", price: 17.84 }]
  },
  {
    category: "Chef's Special",
    name: "S13. General Tso's Shrimp",
    spicy: true,
    description: "Jumbo shrimp lightly fried until crisp and tossed in our chef's sweet, savory, and spicy golden sauce with broccoli and steamed white rice.",
    ingredients: "Jumbo shrimp, broccoli, dried chili peppers, garlic, ginger, golden soy glaze, white rice.",
    sizes: [{ label: "Regular", price: 17.59 }]
  },
  {
    category: "Chef's Special",
    name: "S14. Triple Crown w. Garlic Sauce",
    spicy: true,
    description: "Sliced chicken, jumbo shrimp, and tender beef stir-fried with crisp vegetables in our bold, sweet, tangy, and spicy Szechuan garlic sauce, served with white rice.",
    ingredients: "Chicken, shrimp, beef, broccoli, wood ear mushrooms, water chestnuts, spicy garlic sauce, white rice.",
    sizes: [{ label: "Regular", price: 16.02 }]
  },
  {
    category: "Chef's Special",
    name: "S15. Double Delight",
    spicy: false,
    description: "Plump shrimp and tender sliced white-meat chicken wok-tossed with fresh Chinese vegetables in a delicate white garlic sauce, served with white rice.",
    ingredients: "Shrimp, chicken breast, broccoli, snow peas, carrots, mushrooms, white garlic sauce, white rice.",
    sizes: [{ label: "Regular", price: 15.23 }]
  },
  {
    category: "Chef's Special",
    name: "S16. Bonbon Chicken",
    available: false,
    spicy: false,
    description: "Crispy golden chunks of white-meat chicken glazed in our signature sweet and savory house sauce, served with steamed white rice.",
    ingredients: "Chicken breast, crispy batter, house sweet-savory glaze, white rice.",
    sizes: [{ label: "Regular", price: 15.74 }]
  },
  {
    category: "Chef's Special",
    name: "S17. Beef w. String Bean",
    spicy: false,
    description: "Tender sliced flank steak wok-tossed with crisp green string beans in a rich, savory brown garlic-soy sauce, served with steamed white rice.",
    ingredients: "Beef, string beans, garlic, savory brown sauce, white rice.",
    sizes: [{ label: "Regular", price: 15.74 }]
  },
  // =========================== LUNCH (34 ITEMS) ===========================
  {
    category: "Lunch Specials",
    name: "L1. General Tso's Chicken",
    spicy: true,
    description: "Crispy chunks of chicken tossed in a sweet, savory, and spicy golden sauce.",
    ingredients: "Chicken breast, broccoli, dried chili peppers, minced garlic, soy glaze. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  {
    category: "Lunch Specials",
    name: "L2. Sesame Chicken",
    spicy: false,
    description: "Crispy golden chicken glazed in a sweet and savory brown sesame sauce.",
    ingredients: "Chicken breast, broccoli, sesame seeds, minced garlic, sweet-savory brown glaze. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  {
    category: "Lunch Specials",
    name: "L3. Sweet & Sour Chicken",
    spicy: false,
    description: "Crispy golden-battered chicken served with tangy sweet and sour sauce.",
    ingredients: "Chicken breast, sweet & sour sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  {
    category: "Lunch Specials",
    name: "L4. Chicken w. Broccoli",
    spicy: false,
    description: "Tender sliced chicken breast paired with crisp steamed broccoli in savory brown sauce.",
    ingredients: "Chicken breast, broccoli, minced garlic, savory brown sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  {
    category: "Lunch Specials",
    name: "L5. Chicken w. Cashew Nuts",
    spicy: false,
    description: "Tender chicken breast with crunchy roasted cashew nuts, diced carrots, and diced broccoli in brown sauce.",
    ingredients: "Chicken breast, cashew nuts, diced carrots, diced broccoli, brown sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  {
    category: "Lunch Specials",
    name: "L6. Kung Pao Chicken",
    spicy: true,
    description: "Spicy Szechuan-style chicken stir-fried with roasted peanuts, green bell peppers, diced carrots, diced broccoli, and chili peppers.",
    ingredients: "Chicken breast, peanuts, green bell peppers, diced carrots, diced broccoli, dried chili peppers, soy glaze. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  {
    category: "Lunch Specials",
    name: "L7. Chicken w. Garlic Sauce",
    spicy: true,
    description: "Tender sliced chicken breast in a bold, sweet, tangy, and spicy garlic sauce with crisp vegetables.",
    ingredients: "Chicken breast, broccoli, mushrooms, onions, spicy garlic sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  {
    category: "Lunch Specials",
    name: "L8. Curry Chicken",
    spicy: true,
    description: "Tender sliced chicken simmered with onions in a rich, flavorful golden curry sauce.",
    ingredients: "Chicken breast, white onions, yellow curry powder.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  {
    category: "Lunch Specials",
    name: "L9. Bourbon Chicken",
    spicy: false,
    description: "Tender glazed chicken chunks simmered in a rich, sweet and savory bourbon-style brown sauce with mixed Chinese vegetables.",
    ingredients: "Chicken, soy sauce, minced garlic, carrots, onions, green bell peppers, house bourbon-style glaze. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  {
    category: "Lunch Specials",
    name: "L10. Shrimp w. Garlic Sauce",
    spicy: true,
    description: "Succulent shrimp with mixed Chinese vegetables in spicy garlic sauce.",
    ingredients: "Shrimp, mixed Chinese vegetables, spicy garlic sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.93 }]
  },
  {
    category: "Lunch Specials",
    name: "L11. Shrimp w. Broccoli",
    spicy: false,
    description: "Succulent shrimp paired with crisp fresh broccoli florets in brown sauce.",
    ingredients: "Shrimp, broccoli, brown sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.93 }]
  },
  {
    category: "Lunch Specials",
    name: "L12. Shrimp w. Cashew Nuts",
    spicy: false,
    description: "Succulent shrimp stir-fried with crunchy roasted cashews, diced carrots, and diced broccoli in a savory brown sauce.",
    ingredients: "Shrimp, cashew nuts, diced carrots, diced broccoli, brown sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.93 }]
  },
  {
    category: "Lunch Specials",
    name: "L13. Shrimp w. Lobster Sauce",
    spicy: false,
    description: "Succulent shrimp simmered in a rich, velvety Cantonese egg-white lobster sauce with peas and carrots.",
    ingredients: "Shrimp, eggs, peas, carrots, white lobster sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.93 }]
  },
  {
    category: "Lunch Specials",
    name: "L14. Shrimp w. Vegetables",
    spicy: false,
    description: "Succulent shrimp paired with mixed Chinese vegetables in brown sauce.",
    ingredients: "Shrimp, mixed Chinese vegetables, brown sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.93 }]
  },
  {
    category: "Lunch Specials",
    name: "L15. Sweet & Sour Shrimp",
    spicy: false,
    description: "Crispy golden shrimp served with tangy sweet and sour sauce.",
    ingredients: "Shrimp, sweet & sour sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.93 }]
  },
  {
    category: "Lunch Specials",
    name: "L16. Shrimp w. Snow Peas",
    available: false,
    spicy: false,
    description: "Jumbo shrimp served with fresh snow peas coated in a savory, white sauce.",
    ingredients: "Shrimp, snow peas, white sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.93 }]
  },
  {
    category: "Lunch Specials",
    name: "L17. Chow Mein (Chicken, Pork, Beef, or Shrimp)",
    spicy: false,
    description: "Stir-fried Chinese vegetables with your choice of protein.",
    ingredients: "Choice of chicken, pork, beef, or shrimp, mixed Chinese vegetables, white sauce, crispy noodles. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.82 }],
    optionGroups: [
      {
        title: "Protein Choice",
        type: "radio",
        choices: [
          { label: "Chicken", price: 0 },
          { label: "Pork", price: 0 },
          { label: "Beef", price: 0 },
          { label: "Shrimp", price: 0 }
        ]
      },
      ...lunchUpgradeGroups
    ]
  },
  {
    category: "Lunch Specials",
    name: "L18. Lo Mein (Chicken, Pork, Beef, or Shrimp)",
    spicy: false,
    description: "Soft egg noodles stir-fried with your choice of protein served with crisp vegetables.",
    ingredients: "Choice of chicken, pork, beef, or shrimp, lo mein noodles, mixed Chinese vegetables, soy sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.82 }],
    optionGroups: [
      {
        title: "Protein Choice",
        type: "radio",
        choices: [
          { label: "Chicken", price: 0 },
          { label: "Pork", price: 0 },
          { label: "Beef", price: 0 },
          { label: "Shrimp", price: 0 }
        ]
      },
      ...lunchUpgradeGroups
    ]
  },
  {
    category: "Lunch Specials",
    name: "L19. Beef w. Broccoli",
    spicy: false,
    description: "Tender sliced beef and crisp broccoli florets in savory brown sauce.",
    ingredients: "Beef, broccoli, minced garlic, brown sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.93 }]
  },
  {
    category: "Lunch Specials",
    name: "L20. Pepper Steak w. Onions",
    spicy: false,
    description: "Tender sliced beef wok-seared with green bell peppers and onions in savory brown sauce.",
    ingredients: "Beef, green bell peppers, onions, minced garlic, brown sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.93 }]
  },
  {
    category: "Lunch Specials",
    name: "L21. Beef w. Vegetables",
    spicy: false,
    description: "Tender sliced beef served with assorted fresh Chinese vegetables in savory brown sauce.",
    ingredients: "Beef, mixed Chinese vegetables, brown sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.93 }]
  },
  {
    category: "Lunch Specials",
    name: "L22. Szechuan Beef",
    spicy: true,
    description: "Tender sliced beef stir-fried with shredded vegetables in a bold, spicy Szechuan chili sauce.",
    ingredients: "Beef, mixed Chinese vegetables, Szechuan chili sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.93 }]
  },
  {
    category: "Lunch Specials",
    name: "L23. Mongolian Beef",
    spicy: true,
    description: "Tender beef strips served with onions in a savory-sweet, spicy Mongolian glaze.",
    ingredients: "Beef, white onions, minced garlic, chili soy glaze. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.93 }]
  },
  {
    category: "Lunch Specials",
    name: "L24. Hunan Beef",
    available: false,
    spicy: true,
    description: "Tender sliced beef wok-tossed with fresh vegetables in a rich, spicy Hunan chili-bean sauce.",
    ingredients: "Beef, mixed Chinese vegetables, minced garlic, Hunan chili sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.93 }]
  },
  {
    category: "Lunch Specials",
    name: "L25. Beef w. Garlic Sauce",
    spicy: true,
    description: "Tender sliced beef stir-fried with mixed Chinese vegetables in sweet-spicy garlic sauce.",
    ingredients: "Beef, mixed Chinese vegetables, spicy garlic sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.93 }]
  },
  {
    category: "Lunch Specials",
    name: "L26. Pork w. Garlic Sauce",
    spicy: true,
    description: "Tender roast pork stir-fried with mixed Chinese vegetables in sweet-spicy garlic sauce.",
    ingredients: "Roast pork, mixed Chinese vegetables, spicy garlic sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  {
    category: "Lunch Specials",
    name: "L27. Pork w. Vegetables",
    spicy: false,
    description: "Tender sliced roast pork served with fresh Chinese vegetables in savory brown sauce.",
    ingredients: "Roast pork, mixed Chinese vegetables, brown sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  {
    category: "Lunch Specials",
    name: "L28. Szechuan Pork",
    spicy: true,
    description: "Tender pork stir-fried with mixed Chinese vegetables in spicy Szechuan chili sauce.",
    ingredients: "Roast pork, mixed Chinese vegetables, Szechuan chili sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  {
    category: "Lunch Specials",
    name: "L29. Boneless Ribs",
    available: false,
    spicy: false,
    description: "Tender, juicy boneless pork ribs glazed in sweet Chinese BBQ sauce.",
    ingredients: "Boneless pork, house Chinese BBQ sauce.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  {
    category: "Lunch Specials",
    name: "L30. Chicken Wings (5)",
    spicy: false,
    description: "Five crispy, golden-fried chicken wings seasoned to perfection.",
    ingredients: "Fried chicken wings, house seasoning.",
    sizes: [{ label: "Lunch", price: 9.93 }]
  },
  {
    category: "Lunch Specials",
    name: "L31. Sweet & Sour Pork",
    spicy: false,
    description: "Crispy golden-battered pork pieces with tangy sweet and sour sauce.",
    ingredients: "Pork, sweet & sour sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  {
    category: "Lunch Specials",
    name: "L32. Vegetable Delight",
    spicy: false,
    description: "Assorted fresh Chinese vegetables wok-tossed in a savory brown sauce.",
    ingredients: "Mixed Chinese vegetables, brown sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  {
    category: "Lunch Specials",
    name: "L33. Bean Curd Home Style",
    spicy: false,
    description: "Golden fried tofu braised with fresh Chinese vegetables in rich savory brown sauce.",
    ingredients: "Fried tofu, mixed Chinese vegetables, brown sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  {
    category: "Lunch Specials",
    name: "L34. Broccoli w. Garlic Sauce",
    spicy: true,
    description: "Fresh steamed broccoli florets tossed in our bold, sweet, tangy, and spicy Szechuan garlic sauce.",
    ingredients: "Broccoli, minced garlic, brown garlic sauce. Contains flour.",
    sizes: [{ label: "Lunch", price: 9.72 }]
  },
  // =========================== SIDE ORDER (4 ITEMS) ===========================
  {
    category: "Side Order",
    name: "112. White Rice",
    spicy: false,
    description: "Fluffy, freshly steamed long-grain white rice.",
    ingredients: "Steamed white rice.",
    sizes: [
      { label: "Sm.", price: 2.63 },
      { label: "Lg.", price: 4.73 }
    ]
  },
  {
    category: "Side Order",
    name: "113. Fried Noodles",
    spicy: false,
    description: "Crunchy, golden-fried crispy wonton noodle strips—perfect for topping soups or snacking.",
    ingredients: "Wheat flour noodles, vegetable oil.",
    sizes: [
      { label: "Sm.", price: 0.53 },
      { label: "Lg.", price: 1.05 }
    ]
  },
  {
    category: "Side Order",
    name: "114. Brown Sauce",
    spicy: false,
    description: "A side container of our rich, savory house brown garlic-soy sauce.",
    ingredients: "Soy sauce, minced garlic, cornstarch.",
    sizes: [
      { label: "Sm.", price: 1.58 },
      { label: "Lg.", price: 3.15 }
    ]
  },
  {
    category: "Side Order",
    name: "115. Hot Chili Oil",
    spicy: true,
    description: "A side cup of house-infused fiery red chili oil.",
    ingredients: "Vegetable oil, crushed red chili peppers.",
    sizes: [
      { label: "Cup", price: 0.50 }
    ]
  }
];

// HELPER TO FORMAT MONEY CLEANLY ($3.25)
function formatMoney(amount) {
  return "$" + amount.toFixed(2);
}

// ==============================================================================================
// 3. TOP TAB SWITCHING (HOME <--> MENU <--> MY ORDER)
// ==============================================================================================
const homeBtn = document.getElementById("btn-home");
const menuBtn = document.getElementById("btn-menu");
const orderBtn = document.getElementById("btn-order");

const pageHome = document.getElementById("page-home");
const pageMenu = document.getElementById("page-menu");
const pageOrder = document.getElementById("page-order");

function switchTab(targetTab) {
  window.scrollTo(0,0);
 
  homeBtn.classList.remove("active");
  menuBtn.classList.remove("active");
  orderBtn.classList.remove("active");
 
  pageHome.classList.add("hidden");
  pageMenu.classList.add("hidden");
  pageOrder.classList.add("hidden");
 
  if (targetTab === "home") {
    homeBtn.classList.add("active");
    pageHome.classList.remove("hidden");
  } else if (targetTab === "menu") {
    menuBtn.classList.add("active");
    pageMenu.classList.remove("hidden");
   
    // CLEAR SEARCH & RESET SIDEBAR HIGHLIGHTS
    const searchBox = document.getElementById("menu-search-input");
    if (searchBox && searchBox.value !== "") {
      searchBox.value = "";
      searchBox.dispatchEvent(new Event("input"));
    }
    const sidebar = document.querySelector(".category-sidebar");
    if (sidebar) sidebar.scrollTop = 0;
   
    document.querySelectorAll(".cat-link-btn").forEach(function(btn) {
      btn.classList.remove("active-cat");
    });
    const firstCatBtn = document.querySelector(".cat-link-btn");
    if (firstCatBtn) firstCatBtn.classList.add("active-cat");
  } else if (targetTab === "order") {
    orderBtn.classList.add("active");
    pageOrder.classList.remove("hidden");
    renderCartPage();
  }
 
  updateFloatingCartVisibility();
}

homeBtn.addEventListener("click", function() { switchTab("home"); });
menuBtn.addEventListener("click", function() { switchTab("menu"); });
orderBtn.addEventListener("click", function() { switchTab("order"); });

// ==============================================================================================
// 4. BUILD LEFT CATEGORY SIDEBAR & RIGHT MENU CARDS
// ==============================================================================================
const categoryNavList = document.getElementById("category-nav-list");
const menuSectionsContainer = document.getElementById("menu-sections-container");

let isClickScrolling = false; // PAUSE SCROLL-SPY WHILE JUMPING TO CLICK
let scrollTimer = null;

categories.forEach(function(categoryName) {
  // CREATE A CLEAN ID LIKE "cat-fried-rice" FOR SMOOTH SCROLLING
  const sectionId = "cat-" + categoryName.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  // A) LEFT SIDEBAR BUTTON
  const navLi = document.createElement("li");
  const navLink = document.createElement("a");
  navLink.href = "#" + sectionId;
  navLink.className = "cat-link-btn";
  navLink.innerText = categoryName;

  // HIGHLIGHT THIS CATEGORY IMMEDIATELY WHEN CLICKED AND PAUSE SCROLL-SPY
  navLink.addEventListener("click", function() {
    isClickScrolling = true;
    document.querySelectorAll(".cat-link-btn").forEach(function(btn) {
      btn.classList.remove("active-cat");
    });
    navLink.classList.add("active-cat");

    // RE-ENABLE SCROLL-SPY ONCE THE SMOOTH SCROLL FINISHES (~800ms)
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(function() {
      isClickScrolling = false;
    }, 800);
  });

  navLi.appendChild(navLink);
  categoryNavList.appendChild(navLi);

  // B) RIGHT CATEGORY SECTION CARD
  const sectionCard = document.createElement("div");
  sectionCard.className = "menu-category-card";
  sectionCard.id = sectionId;

  const heading = document.createElement("h2");
  heading.innerText = categoryName;
  sectionCard.appendChild(heading);

  if (categorySubtitles[categoryName]) {
    const subtitle = document.createElement("p");
    subtitle.className = "category-subtitle";
    subtitle.innerText = categorySubtitles[categoryName];
    sectionCard.appendChild(subtitle);
  }

  const divider = document.createElement("div");
  divider.className = "gold-divider";
  sectionCard.appendChild(divider);

  // FILTER DISHES BELONGING TO THIS CATEGORY
  const dishesInCategory = menuItems.filter(function(item) {
    return item.category === categoryName;
  });

  if (dishesInCategory.length === 0) {
    // PLACEHOLDER NOTE FOR CATEGORIES YOU HAVEN'T ADDED ITEMS TO YET
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "empty-category-note";
    emptyMsg.innerText = "Dishes coming soon...";
    sectionCard.appendChild(emptyMsg);
  } else {
    dishesInCategory.forEach(function(dish) {
      const row = document.createElement("div");
      row.className = "dish-row";
      row.dataset.searchText = (dish.name + " " + dish.description + " " + dish.ingredients + (dish.spicy ? " spicy" : "")).toLowerCase();

      // FORMAT SIMPLE PRICE DISPLAY (e.g., "Sm $3.25 / Lg $5.50" or "$12.95")
      const priceText = dish.sizes.length > 1
      ? dish.sizes.map(function(s) { return s.label + ": " + formatMoney(s.price); }).join(" | ")
      : formatMoney(dish.sizes[0].price);

      const spicyIcon = dish.spicy ? " 🌶" : "";

      const isLunchLocked = dish.category === "Lunch Specials" && !isLunchTimeNow();
      const isSoldOut = dish.available === false || isLunchLocked;
      if (isSoldOut) {
        row.classList.add("sold-out");
      }

      const nameSpan = document.createElement("span");
      nameSpan.className = "dish-name";
      nameSpan.innerText = dish.name + spicyIcon;

      if (isSoldOut) {
        const badge = document.createElement("span");
        badge.className = "sold-out-badge";
        badge.innerText = isLunchLocked ? "11am–3pm Only" : "Sold Out";
        nameSpan.appendChild(badge);
      }

      const priceSpan = document.createElement("span");
      priceSpan.className = "dish-price";
      priceSpan.innerText = isLunchLocked ? priceText : (isSoldOut ? "Unavailable" : priceText);

      row.appendChild(nameSpan);
      row.appendChild(priceSpan);

      if (!isSoldOut) {
        // OPENS DISH POP-UP MODAL ON CLICK AND HIGHLIGHTS
        row.addEventListener("click", function() {
          openDishModal(dish, row);
        });
      }

      sectionCard.appendChild(row);
    });
  }

  menuSectionsContainer.appendChild(sectionCard);
});

// ==============================================================================================
// 5. DISH CUSTOMIZATION MODAL & DYNAMIC PRICE CALCULATOR
// ==============================================================================================
const modalBackdrop = document.getElementById("dish-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const qtyMinusBtn = document.getElementById("qty-minus-btn");
const qtyPlusBtn = document.getElementById("qty-plus-btn");
const qtyDisplay = document.getElementById("modal-qty-display");
const addToOrderBtn = document.getElementById("add-to-order-btn");

let currentDish = null;
let currentQty = 1;

function updateModalLivePrice() {
  if (!currentDish) return;

  const selectedSizeInput = document.querySelector('input[name="dish-size"]:checked');
  const sizePrice = selectedSizeInput ? parseFloat(selectedSizeInput.value) : 0;

  let addonsTotal = 0;
  document.querySelectorAll('#modal-addons input:checked').forEach(function(inputEl) {
    addonsTotal += parseFloat(inputEl.value);
  });

  const lineTotal = (sizePrice + addonsTotal) * currentQty;
  addToOrderBtn.innerText = "Add to Order — " + formatMoney(lineTotal);
}

function openDishModal(dish, rowElement) {
  currentDish = dish;
  currentQty = 1;
  qtyDisplay.innerText = "1";
  // CLEAR ANY PREVIOUSLY HIGHLIGHTED ROW AND HIGHLIGHT THE CLICKED ONE
  document.querySelectorAll(".dish-row").forEach(function(r) {
    r.classList.remove("selected-dish");
  });
  if (rowElement) {
    rowElement.classList.add("selected-dish");
  }

  document.getElementById("modal-title").innerText = dish.name;
  document.getElementById("modal-desc").innerText = dish.description;
  document.getElementById("modal-ingredients").innerText = dish.ingredients;
  document.getElementById("modal-instructions").value = "";

  // SHOW OR HIDE SPICY BADGE
  const spicyBadge = document.getElementById("modal-spicy-badge");
  if (dish.spicy) {
    spicyBadge.classList.remove("hidden");
  } else {
    spicyBadge.classList.add("hidden");
  }
 
  // BUILD SIZE RADIO OPTIONS (DEFAULT FIRST OPTION SELECTED)
  const sizesContainer = document.getElementById("modal-sizes");
  sizesContainer.innerHTML = "";
  dish.sizes.forEach(function(size, idx) {
    const label = document.createElement("label");
    label.className = "option-row";
   
    const leftDiv = document.createElement("div");
    leftDiv.className = "option-left";
   
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "dish-size";
    radio.value = size.price;
    radio.dataset.label = size.label;
    if (idx === 0) radio.checked = true;
    radio.addEventListener("change", updateModalLivePrice);
   
    const textSpan = document.createElement("span");
    textSpan.innerText = size.label;
   
    leftDiv.appendChild(radio);
    leftDiv.appendChild(textSpan);
   
    const priceSpan = document.createElement("span");
    priceSpan.className = "option-price";
    priceSpan.innerText = formatMoney(size.price);
   
    label.appendChild(leftDiv);
    label.appendChild(priceSpan);
    sizesContainer.appendChild(label);
  });

  // BUILD OPTION GROUPS (SUPPORTS MULTIPLE INDEPENDENT RADIO OR CHECKBOX GROUPS)
  const addonsSection = document.getElementById("modal-addons-section");
  const addonsContainer = document.getElementById("modal-addons");
  addonsContainer.innerHTML = "";

  const optionGroups = dish.optionGroups || categoryAddons[dish.category] || new Array();
  if (optionGroups.length > 0) {
    addonsSection.classList.remove("hidden");

    optionGroups.forEach(function(group, groupIdx) {
      const groupHeading = document.createElement("h4");
      groupHeading.innerText = group.title;
      groupHeading.style.marginTop = groupIdx > 0 ? "14px" : "0";
      addonsContainer.appendChild(groupHeading);

      group.choices.forEach(function(choice, choiceIdx) {
        const label = document.createElement("label");
        label.className = "option-row";

        const leftDiv = document.createElement("div");
        leftDiv.className = "option-left";

        const input = document.createElement("input");
        input.type = group.type; // "RADIO" OR "CHECKBOX"
        input.name = "addon-group-" + groupIdx; // SEPARATE RADIO GROUP PER SUBCATEGORY!
        input.value = choice.price;
        input.dataset.label = choice.label;
        if (group.type === "radio" && choiceIdx === 0) {
          input.checked = true;
        }
        input.addEventListener("change", updateModalLivePrice);

        const textSpan = document.createElement("span");
        textSpan.innerText = choice.label;

        leftDiv.appendChild(input);
        leftDiv.appendChild(textSpan);

        const priceSpan = document.createElement("span");
        priceSpan.className = "option-price";
        priceSpan.innerText = choice.price > 0 ? "+" + formatMoney(choice.price) : "No Extra Cost";

        label.appendChild(leftDiv);
        label.appendChild(priceSpan);
        addonsContainer.appendChild(label);
      });
    });
  } else {
    addonsSection.classList.add("hidden");
  }
 
  updateModalLivePrice();
  modalBackdrop.classList.remove("hidden");
}
 
function closeDishModal() {
  modalBackdrop.classList.add("hidden");
  document.querySelectorAll(".dish-row").forEach(function(r) {
    r.classList.remove("selected-dish");
  });
}

qtyMinusBtn.addEventListener("click", function() {
  if (currentQty > 1) {
    currentQty--;
    qtyDisplay.innerText = currentQty;
    updateModalLivePrice();
  }
});

qtyPlusBtn.addEventListener("click", function() {
  currentQty++;
  qtyDisplay.innerText = currentQty;
  updateModalLivePrice();
});

closeModalBtn.addEventListener("click", closeDishModal);
modalBackdrop.addEventListener("click", function(e) {
  if (e.target === modalBackdrop) {
    closeDishModal();
  }
});

// ==============================================================================================
// 6. CART STATE, FLOATING BAR & CHECKOUT / RECEIPT LOGIC
// ==============================================================================================
let cart = new Array();
try {
  const savedCart = localStorage.getItem("gc_saved_cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
} catch (e) {
  cart = new Array();
}

function saveCartToStorage() {
  try {
    localStorage.setItem("gc_saved_cart", JSON.stringify(cart));
  } catch (e) {
    // IGNORE STORAGE ERRORS IN PRIVATE BROWSING
  }
}

const navCartCount = document.getElementById("nav-cart-count");
const floatingCartBtn = document.getElementById("floating-cart-btn");
const floatingCartText = document.getElementById("floating-cart-text");

function getCartSummary() {
  let totalItems = 0;
  let subtotal = 0;
  cart.forEach(function(item) {
    totalItems += item.qty;
    subtotal += item.lineTotal;
  });
  const tax = subtotal * 0.065;
  const total = subtotal + tax;
  return { totalItems: totalItems, subtotal: subtotal, tax: tax, total: total };
}

function updateFloatingCartVisibility() {
  const summary = getCartSummary();
  navCartCount.innerText = summary.totalItems;
  floatingCartText.innerText = "🛒 View Order (" + summary.totalItems + ") — " + formatMoney(summary.subtotal);
 
  // SHOW FLOATING PILL ON HOME & MENU WHEN CART HAS ITEMS; HIDE ON ORDER TAB
  if (summary.totalItems > 0 && pageOrder.classList.contains("hidden")) {
    floatingCartBtn.classList.remove("hidden");
  } else {
    floatingCartBtn.classList.add("hidden");
  }
}

floatingCartBtn.addEventListener("click", function() {
  switchTab("order");
});

// ADD ITEM FROM MODAL TO CART
addToOrderBtn.addEventListener("click", function() {
  if (!currentDish) return;
 
  const selectedSizeInput = document.querySelector('input[name="dish-size"]:checked');
  const sizeLabel = selectedSizeInput ? selectedSizeInput.dataset.label : "Regular";
  const sizePrice = selectedSizeInput ? parseFloat(selectedSizeInput.value) : 0;
 
  const chosenAddons = new Array();
  let addonsTotal = 0;
  document.querySelectorAll('#modal-addons input:checked').forEach(function(inputEl) {
    const extraPrice = parseFloat(inputEl.value);
    if (extraPrice > 0) {
      chosenAddons.push(inputEl.dataset.label + " (+" + formatMoney(extraPrice) + ")");
    } else if (!inputEl.dataset.label.includes("(Included)")) {
      chosenAddons.push(inputEl.dataset.label);
    }
    addonsTotal += extraPrice;
  });
 
  const notes = document.getElementById("modal-instructions").value.trim();
  const unitPrice = sizePrice + addonsTotal;
 
  cart.push({
    name: currentDish.name,
    size: sizeLabel,
    addons: chosenAddons,
    notes: notes,
    qty: currentQty,
    unitPrice: unitPrice,
    lineTotal: unitPrice * currentQty
  });
 
  saveCartToStorage();
  updateFloatingCartVisibility();
  closeDishModal();
});

// RENDER CART ITEMS ON "MY ORDER" TAB
function renderCartPage() {
  const activeView = document.getElementById("cart-active-view");
  const receiptView = document.getElementById("order-receipt-view");
  const listContainer = document.getElementById("cart-items-list");
  const emptyBox = document.getElementById("empty-cart-box");
  const checkoutSection = document.getElementById("checkout-section");
  const subtotalEl = document.getElementById("cart-subtotal");
 
  activeView.classList.remove("hidden");
  receiptView.classList.add("hidden");
  listContainer.innerHTML = "";
 
  if (cart.length === 0) {
    emptyBox.classList.remove("hidden");
    checkoutSection.classList.add("hidden");
    return;
  }
 
  emptyBox.classList.add("hidden");
  checkoutSection.classList.remove("hidden");
 
  cart.forEach(function(item, index) {
    const row = document.createElement("div");
    row.className = "cart-item-row";
   
    const infoDiv = document.createElement("div");
    infoDiv.className = "cart-item-info";
   
    const title = document.createElement("h4");
    title.innerText = item.qty + "x " + item.name + " (" + item.size + ")";
    infoDiv.appendChild(title);
   
    if (item.addons.length > 0) {
      const addonP = document.createElement("p");
      addonP.className = "cart-item-meta";
      addonP.innerText = "Add-ons: " + item.addons.join(", ");
      infoDiv.appendChild(addonP);
    }
   
    if (item.notes) {
      const noteP = document.createElement("p");
      noteP.className = "cart-item-notes";
      noteP.innerText = "Note: \"" + item.notes + "\"";
      infoDiv.appendChild(noteP);
    }
   
    const rightDiv = document.createElement("div");
    rightDiv.className = "cart-item-right";
   
    const priceSpan = document.createElement("span");
    priceSpan.className = "cart-item-total";
    priceSpan.innerText = formatMoney(item.lineTotal);
   
    const stepperDiv = document.createElement("div");
    stepperDiv.className = "cart-qty-control";

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.className = "cart-qty-btn";
    minusBtn.innerText = "—";
    minusBtn.addEventListener("click", function() {
      if (item.qty > 1) {
        item.qty--;
        item.lineTotal = item.unitPrice * item.qty;
      } else {
        cart.splice(index, 1);
      }
      saveCartToStorage();
      updateFloatingCartVisibility();
      renderCartPage();
      updateCheckoutHoursState();
    });

    const qtySpan = document.createElement("span");
    qtySpan.className = "cart-qty-num";
    qtySpan.innerText = item.qty;

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.className = "cart-qty-btn";
    plusBtn.innerText = "+";
    plusBtn.addEventListener("click", function() {
      item.qty++;
      item.lineTotal = item.unitPrice * item.qty;
      saveCartToStorage();
      updateFloatingCartVisibility();
      renderCartPage();
    });

    stepperDiv.appendChild(minusBtn);
    stepperDiv.appendChild(qtySpan);
    stepperDiv.appendChild(plusBtn);

    rightDiv.appendChild(priceSpan);
    rightDiv.appendChild(stepperDiv);
   
    row.appendChild(infoDiv);
    row.appendChild(rightDiv);
    listContainer.appendChild(row);
  });
 
  const summary = getCartSummary();
  subtotalEl.innerText = formatMoney(summary.subtotal);
  document.getElementById("cart-tax").innerText = formatMoney(summary.tax);
  document.getElementById("cart-total").innerText = formatMoney(summary.total);
}

const browseMenuBtn = document.getElementById("browse-menu-btn");
if (browseMenuBtn) {
  browseMenuBtn.addEventListener("click", function() {
    switchTab("menu");
  });
}

// HANDLE ORDER SUBMISSION TO WEB3FORMS + DISPLAY PRINTABLE RECEIPT
// AUTO-FORMAT PHONE INPUT TO (XXX) XXX-XXXX & BLOCK LETTERS
const phoneInput = document.getElementById("cust-phone");
if (phoneInput) {
  phoneInput.addEventListener("input", function() {
    // 1. STRIP OUT EVERYTHING EXCEPT DIGITS 0-9
    let digits = phoneInput.value.replace(/\D/g, "");
   
    // 2. IF THEY TYPES OR AUTOFILLED A LEADING "1" (11 DIGITS), DROP THE COUNTRY CODE
    if (digits.length === 11 && digits.startsWith("1")) {
      digits = digits.substring(1);
    }
   
    // 3. LIMIT TO 10 DIGITS MAX
    digits = digits.substring(0, 10);
   
    // 4. FORMAT CLEANLY AS (XXX) XXX-XXXX
    if (digits.length > 6) {
      phoneInput.value = "(" + digits.substring(0, 3) + ") " + digits.substring(3, 6) + "-" + digits.substring(6);
    } else if (digits.length > 3) {
      phoneInput.value = "(" + digits.substring(0, 3) + ") " + digits.substring(3);
    } else if (digits.length > 0) {
      phoneInput.value = "(" + digits;
    } else {
      phoneInput.value = "";
    }
  });
}

const checkoutForm = document.getElementById("checkout-form");
if (checkoutForm) {
  checkoutForm.addEventListener("submit", async function(e) {
    e.preventDefault();
    if (cart.length === 0) return;
   
    if (!isOnlineOrderingOpen && !ALLOW_CLOSED_TEST_ORDERS) {
      updateCheckoutHoursState();
      return;
    }
   
    // BLOCK SPAM BOTS THAT AUTO-CHECK HIDDEN FIELDS
    const botCheck = document.getElementById("botcheck");
    if (botCheck && botCheck.checked) {
      return;
    }
   
    const submitBtn = document.getElementById("submit-order-btn");
    const errorMsg = document.getElementById("order-error-msg");
    errorMsg.classList.add("hidden");
   
    const firstName = document.getElementById("cust-first-name").value.trim();
    const lastName = document.getElementById("cust-last-name").value.trim();
    const phone = document.getElementById("cust-phone").value.trim();
   
    // 1. SMART US PHONE VALIDATION (BLOCKS REPEATING DIGITS, 0/1 PREFIXES, & 555)
    const cleanPhone = phone.replace(/\D/g, "");
    const isAllSameDigit = /^(\d)\1{9}$/.test(cleanPhone);
    const invalidAreaOrExchange = cleanPhone[0] === "0" || cleanPhone[0] === "1" || cleanPhone[3] === "0" || cleanPhone[3] === "1";
    const isFake555 = cleanPhone.substring(3, 6) === "555";

    if (cleanPhone.length !== 10 || isAllSameDigit || invalidAreaOrExchange || isFake555) {
      errorMsg.innerText = "Please enter a valid 10-digit US phone number so we can reach you if needed.";
      errorMsg.classList.remove("hidden");
      phoneInput.focus();
      return;
    }
   
    const email = document.getElementById("cust-email").value.trim();
   
    // 2. REQUIRE A VALID DOMAIN EXTENSION ON EMAIL (BLOCKS "x@x")
    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email)) {
      errorMsg.innerText = "Please enter a complete email address (e.g., name@gmail.com).";
      errorMsg.classList.remove("hidden");
      document.getElementById("cust-email").focus();
      return;
    }
   
    const summary = getCartSummary();
    const orderNumber = "GC—" + Math.floor(1000 + Math.random() * 9000);
    const orderTime = new Date().toLocaleString("en-US", { timeZone: "America/New_York" });
   
    // 3. BLOCK RAPID REPEAT SUBMISSIONS (2-MINUTE COOLDOWN TO PROTECT MONTHLY QUOTA)
    const lastOrderTime = parseInt(localStorage.getItem("gc_last_order_ts") || "0", 10);
    if (Date.now() - lastOrderTime < 120000) {
      errorMsg.innerText = "You just placed an order! Please wait 2 minutes before submitting another, or call (561) 748-8688 to add to your order.";
      errorMsg.classList.remove("hidden");
      return;
    }
   
    // FORMAT PLAIN-TEXT ORDER TICKET FOR EMAIL
    const itemLines = cart.map(function(item, i) {
      let line = (i + 1) + ". " + item.qty + "x " + item.name + " [" + item.size + "] — " + formatMoney(item.lineTotal);
      if (item.addons.length > 0) line += "\n  Add-ons: " + item.addons.join(", ");
      if (item.notes) line += "\n  Special Instructions: " + item.notes;
      return line;
    }).join("\n\n");
   
    const emailBody =
      "NEW CARRYOUT ORDER #" + orderNumber + "\n" +
      "Time (FL): " + orderTime + "\n" +
      "Customer: " + firstName + " " + lastName + "\n" +
      "Phone: " + phone + "\n" +
      "Email: " + email + "\n" +
      "----------------------------------------\n" +
      itemLines + "\n" +
      "----------------------------------------\n" +
      "SUBTOTAL: " + formatMoney(summary.subtotal) + "\n" +
      "TAX (6.5%): " + formatMoney(summary.tax) + "\n" +
      "TOTAL DUE AT PICKUP: " + formatMoney(summary.total);
   
    submitBtn.disabled = true;
    submitBtn.innerText = "Sending Order...";
   
    try {
      // ONLY CALL WEB3FORMS IF ACCESS KEY IS SET; OTHERWISE SHOW RECEIPT FOR LOCAL TESTING
      if (WEB3FORMS_ACCESS_KEY) {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            botcheck: false,
            subject: "New Carryout Order #" + orderNumber + " — " + firstName + " " + lastName,
            from_name: "Golden Chopsticks Website",
            name: firstName + " " + lastName,
            phone: phone,
            email: email,
            message: emailBody
          })
        });
        const result = await response.json();
        if (!result.success) {
          throw new Error(result.message || "Failed to send order.");
        }
      }
     
      // SHOW RECEIPT SCREEN TO CUSTOMER
      const receiptDetails = document.getElementById("receipt-details");
      receiptDetails.innerHTML =
        "<p><strong>Order #:</strong> " + orderNumber + "</p>" +
        "<p><strong>Placed:</strong> " + orderTime + " (ET)</p>" +
        "<p><strong>Customer:</strong> " + firstName + " " + lastName + " (" + phone + ")</p>" +
        "<hr style='margin: 12px 0; border: 0; border-top: 1px solid #D8CFC0;'>" +
        "<pre style='font-family: inherit; white-space: pre-wrap;'>" + itemLines + "</pre>" +
        "<hr style='margin: 12px 0; border: 0; border-top: 1px solid #D8CFC0;'>" +
        "<p><strong>Subtotal:</strong> " + formatMoney(summary.subtotal) + "</p>" +
        "<p><strong>FL Sales Tax (6.5%):</strong> " + formatMoney(summary.tax) + "</p>" +
        "<p style='font-size: 1.2rem; color: var(--crimson-red); margin-top: 6px;'><strong>Total Due at Pickup:</strong> " + formatMoney(summary.total) + "</p>";
     
      document.getElementById("cart-active-view").classList.add("hidden");
      document.getElementById("order-receipt-view").classList.remove("hidden");
     
      // RESET CART STATE
      cart = new Array();
      saveCartToStorage();
      updateFloatingCartVisibility();
      localStorage.setItem("gc_last_order_ts", Date.now().toString());
      checkoutForm.reset();
    } catch (err) {
      errorMsg.innerText = "Could not send order automatically (" + err.message + "). Please call (561) 748-8688 to place your order!";
      errorMsg.classList.remove("hidden");
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerText = "Send Carryout Order to Kitchen";
    }
  });
}

const startNewOrderBtn = document.getElementById("start-new-order-btn");
if (startNewOrderBtn) {
  startNewOrderBtn.addEventListener("click", function() {
    switchTab("menu");
  });
}

// ==============================================================================================
// 7. AUTO SCROLL-SPY (SYNCS LEFT SIDEBAR HIGHLIGHT WITH SCROLL POSITION)
// ==============================================================================================
const sidebarEl = document.querySelector(".category-sidebar");

function setActiveCategoryButton(sectionId) {
  const navList = document.getElementById("category-nav-list");
  document.querySelectorAll(".cat-link-btn").forEach(function(btn) {
    if (btn.getAttribute("href") === "#" + sectionId) {
      if (!btn.classList.contains("active-cat")) {
        btn.classList.add("active-cat");
        if (window.innerWidth <= 768 && navList) {
          // SCROLL HORIZONTAL PILL BAR ON PHONES
          navList.scrollLeft = btn.offsetLeft - (navList.clientWidth / 2) + (btn.offsetWidth / 2);
        } else if (sidebarEl) {
          // SCROLL VERTICAL SIDEBAR ON LAPTOPS / DESKTOPS
          sidebarEl.scrollTop = btn.offsetTop - sidebarEl.clientHeight / 2;
        }
      }
    } else {
      btn.classList.remove("active-cat");
    }
  });
}

function updateActiveCategoryOnScroll() {
  if (pageMenu.classList.contains("hidden") || isClickScrolling) return;

  const sectionCards = document.querySelectorAll(".menu-category-card");
  if (sectionCards.length === 0) return;

  const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
  const scrollHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
  const clientHeight = window.innerHeight || document.documentElement.clientHeight;

  // 1. AT THE VERY TOP OF THE PAGE --> HIGHLIGHT THE FIRST CATEGORY
  if (scrollTop <= 60) {
    setActiveCategoryButton(sectionCards.item(0).id);
    return;
  }

  // 2. AT THE VERY BOTTOM OF THE PAGE --> HIGHLIGHT THE LAST CATEGORY
  if (scrollTop + clientHeight >= scrollHeight - 25) {
    setActiveCategoryButton(sectionCards.item(sectionCards.length - 1).id);
    return;
  }

  // 3. IN THE MIDDLE --> PICK THE FIRST CATEGORY WHOSE BOTTOM EDGE IS STILL VISIBLE BELOW THE TOP EDGE (80px)
  let currentCard = sectionCards.item(0);
  for (let i = 0; i < sectionCards.length; i++) {
    const rect = sectionCards.item(i).getBoundingClientRect();
    if (rect.bottom > 0) {
      currentCard = sectionCards.item(i);
      break; // STOP AT THE VERY FIRST CARD STILL VISIBLE AT THE TOP OF THE SCREEN
    }
  }

  setActiveCategoryButton(currentCard.id);
}

window.addEventListener("scroll", updateActiveCategoryOnScroll);

// ==============================================================================================
// 8. LIVE OPEN / CLOSED STATUS BADGE (TEQUESTA, FL EASTERN TIME)
// ==============================================================================================
let isRestaurantOpen = false;
let isOnlineOrderingOpen = false;

function updateRestaurantStatus() {
  const badge = document.getElementById("live-status-badge");
  if (!badge) return;

  // CONVERT CURRENT TIME STRICTLY TO AMERICA/NY (FLORIDA TIME)
  const nowInFL = new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" }));
  const day = nowInFL.getDay(); // 0 = SUNDAY, 1 = MONDAY ... 6 = SATURDAY
  const currentMinutes = nowInFL.getHours() * 60 + nowInFL.getMinutes();

  const closeTime = 21 * 60 + 30; // 9:30 PM STORE CLOSE
  const onlineCutoff = closeTime - 10; // 9:20 PM ONLINE ORDERING CUTOFF (10 MINS BEFORE CLOSE)
  let isOpen = false;
  let canOrderOnline = false;
  let statusText = "";

  if (day === 1) {
    isOpen = false;
    statusText = "\u2B24 Closed Today ● Opens Tuesday at 11:00 AM";
  } else if (day === 0) {
    const sunOpen = 15 * 60;
    if (currentMinutes >= sunOpen && currentMinutes < closeTime) {
      isOpen = true;
      canOrderOnline = currentMinutes < onlineCutoff;
      statusText = canOrderOnline
        ? "\u2B24 Open Now ● Closes at 9:30 PM"
        : "\u2B24 Open Now (Closes 9:30 PM) ● Online Ordering Closed for Tonight";
    } else if (currentMinutes < sunOpen) {
      statusText = "\u2B24 Closed Now ● Opens Today at 3:00 PM";
    } else {
      statusText = "\u2B24 Closed Now ● Opens Tuesday at 11:00 AM";
    }
  } else {
    const weekdayOpen = 11 * 60;
    if (currentMinutes >= weekdayOpen && currentMinutes < closeTime) {
      isOpen = true;
      canOrderOnline = currentMinutes < onlineCutoff;
      statusText = canOrderOnline
        ? "\u2B24 Open Now ● Closes at 9:30 PM"
        : "\u2B24 Open Now (Closes 9:30 PM) ● Online Ordering Closed for Tonight";
    } else if (currentMinutes < weekdayOpen) {
      statusText = "\u2B24 Closed Now ● Opens Today at 11:00 AM";
    } else if (day === 6) {
      statusText = "\u2B24 Closed Now ● Opens Sunday at 3:00 PM";
    } else {
      statusText = "\u2B24 Closed Now ● Opens Tomorrow at 11:00 AM";
    }
  }

  isRestaurantOpen = isOpen;
  isOnlineOrderingOpen = canOrderOnline;
  badge.innerText = statusText;
  badge.className = "status-pill " + (isOpen ? "status-open" : "status-closed");
  updateCheckoutHoursState();
}

function isLunchTimeNow() {
  if (ALLOW_CLOSED_TEST_ORDERS) return true; // LETS YOU PREVIEW LUNCH ITEMS WHILE TESTING!
  const nowInFL = new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" }));
  const day = nowInFL.getDay(); // 2 = TUE, 3 = WED, 4 = THU, 5 = FRI, 6 = SAT
  const currentMinutes = nowInFL.getHours() * 60 + nowInFL.getMinutes();
  const isTueThroughSat = day >= 2 && day <= 6;
  const isBetween11And3 = currentMinutes >= (11 * 60) && currentMinutes < (15 * 60);
  return isTueThroughSat && isBetween11And3;
}

function updateCheckoutHoursState() {
  const submitBtn = document.getElementById("submit-order-btn");
  const errorMsg = document.getElementById("order-error-msg");
  const badge = document.getElementById("live-status-badge");
  if (!submitBtn || !errorMsg) return;

  if (!isOnlineOrderingOpen && !ALLOW_CLOSED_TEST_ORDERS) {
    submitBtn.disabled = true;
    submitBtn.style.opacity = "0.55";
    submitBtn.style.cursor = "not-allowed";
    submitBtn.innerText = "Online Ordering Paused (Kitchen Closed)";
    errorMsg.innerText = badge ? badge.innerText.replace("\u2B24 ", "") + " — Feel free to build your cart now and submit when we open!" : "We are currently closed.";
    errorMsg.classList.remove("hidden");
  } else {
    submitBtn.disabled = false;
    submitBtn.style.opacity = "1";
    submitBtn.style.cursor = "pointer";
    submitBtn.innerText = "Send Carryout Order to Kitchen";
    errorMsg.classList.add("hidden");
  }
}

// RUN IMMEDIATELY ON PAGE LOAD AND REFRESH EVERY 60 SECONDS
updateRestaurantStatus();
setInterval(updateRestaurantStatus, 60000);

// ==============================================================================================
// 9. LIVE MENU SEARCH BAR FILTER
// ==============================================================================================
const searchInput = document.getElementById("menu-search-input");
const clearSearchBtn = document.getElementById("clear-search-btn");
const noResultsMsg = document.getElementById("no-search-results");

if (searchInput) {
  searchInput.addEventListener("input", function() {
    const query = searchInput.value.toLowerCase().trim();
    const allCards = document.querySelectorAll(".menu-category-card");
    const allNavBtns = document.querySelectorAll(".cat-link-btn");
    let anyCategoryVisible = false;

    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle("hidden", query.length === 0);
    }

    allCards.forEach(function(card, index) {
      const matchingNavLi = allNavBtns.item(index) ? allNavBtns.item(index).parentElement : null;

      if (query === "") {
        card.classList.remove("hidden");
        if (matchingNavLi) matchingNavLi.classList.remove("hidden");
        card.querySelectorAll(".dish-row").forEach(function(row) {
          row.classList.remove("hidden");
        });
        anyCategoryVisible = true;
        return;
      }

      const rows = card.querySelectorAll(".dish-row");
      let hasVisibleDish = false;

      rows.forEach(function(row) {
        const searchable = row.dataset.searchText || row.innerText.toLowerCase();
        if (searchable.includes(query)) {
          row.classList.remove("hidden");
          hasVisibleDish = true;
        } else {
          row.classList.add("hidden");
        }
      });

      if (hasVisibleDish) {
        card.classList.remove("hidden");
        if (matchingNavLi) matchingNavLi.classList.remove("hidden");
        anyCategoryVisible = true;
      } else {
        card.classList.add("hidden");
        if (matchingNavLi) matchingNavLi.classList.add("hidden");
      }
    });

    if (noResultsMsg) {
      noResultsMsg.classList.toggle("hidden", anyCategoryVisible);
    }
  });
}

if (clearSearchBtn && searchInput) {
  clearSearchBtn.addEventListener("click", function() {
    searchInput.value = "";
    searchInput.dispatchEvent(new Event("input"));
    searchInput.focus();
  });
}

updateFloatingCartVisibility();
