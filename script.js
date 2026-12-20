/**
 * RFC RESTAURANT - REHAMAN FRIED CHICKEN
 * Standalone Frontend JavaScript
 * High-resolution item-specific web food photography, dynamic cart, lighting & animations
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     1. PRIMARY CATEGORY GROUPS (FOR FAST-FOOD CATALOG CARD VIEW)
     ========================================================================== */
  const categoryGroups = [
    {
      id: 'strips-popcorn',
      name: 'PopCorn & Strips',
      icon: '🍗',
      coverImg: 'assets/images/chicken_strips.jpg',
      itemCount: '2 Master Cards • 7 Portion Sizes',
      startingPrice: '₹120',
      desc: 'Golden crunchy chicken popcorn and succulent marinated strips fried crispy on order with secret KFC-style seasonings.'
    },
    {
      id: 'fries',
      name: 'French Fries',
      icon: '🍟',
      coverImg: 'assets/images/fries_periperi.jpg',
      itemCount: '4 Varieties',
      startingPrice: '₹70',
      desc: 'Crispy hot golden french fries tossed in classic salt, fiery peri-peri, Cajun spices, or mini snack packs.'
    },
    {
      id: 'veg-burgers',
      name: 'Veg Burgers',
      icon: '🍔',
      coverImg: 'assets/images/burger_veg.jpg',
      itemCount: '6 Varieties',
      startingPrice: '₹80',
      desc: 'Freshly toasted sesame buns packed with crispy vegetable patties, spicy tikka, BBQ sauce, and tender paneer.'
    },
    {
      id: 'chicken-burgers',
      name: 'Chicken Burgers',
      icon: '🍔',
      coverImg: 'assets/images/burger_chicken.jpg',
      itemCount: '4 Varieties',
      startingPrice: '₹100',
      desc: 'Juicy golden double-breaded chicken fillets, smoky BBQ chicken burgers, and chef special RFC loaded burgers.'
    },
    {
      id: 'veg-wraps',
      name: 'Veg Wraps',
      icon: '🌯',
      coverImg: 'assets/images/wrap_veg.jpg',
      itemCount: '6 Varieties',
      startingPrice: '₹80',
      desc: 'Grilled tortilla rolls wrapped around crunchy garden greens, spiced paneer tikka, and chef special dips.'
    },
    {
      id: 'chicken-wraps',
      name: 'Shawarma & Chicken Wraps',
      icon: '🌯',
      coverImg: 'assets/images/shawarma_classic.jpg',
      itemCount: '6 Varieties',
      startingPrice: '₹90',
      desc: 'Authentic slow-roasted chicken shawarma, grilled chicken wraps, egg omelet wraps, and RFC special wraps.'
    },
    {
      id: 'veg-sandwiches',
      name: 'Veg Sandwiches & Bread',
      icon: '🥪',
      coverImg: 'assets/images/sandwich_veg.jpg',
      itemCount: '4 Varieties',
      startingPrice: '₹80',
      desc: 'Grilled golden cheese sandwiches, seasoned paneer toasties, BBQ sandwiches, and garlic cheese bread.'
    },
    {
      id: 'chicken-sandwiches',
      name: 'Chicken Sandwiches',
      icon: '🥪',
      coverImg: 'assets/images/sandwich_chicken.jpg',
      itemCount: '3 Varieties',
      startingPrice: '₹100',
      desc: 'Toasted club sandwiches packed with tender shredded chicken, tandoori chicken tikka, and smoky BBQ glaze.'
    },
    {
      id: 'veg-biryani',
      name: 'Veg Biryani',
      icon: '🍚',
      coverImg: 'assets/images/biryani_veg.jpg',
      itemCount: '5 Varieties',
      startingPrice: '₹70',
      desc: 'Fragrant basmati rice infused with traditional spices, garden vegetables, fresh paneer cubes, and roasted kaju.'
    },
    {
      id: 'chicken-biryani',
      name: 'Chicken & Mutton Biryani',
      icon: '🍚',
      coverImg: 'assets/images/biryani_chicken_dum.jpg',
      itemCount: '10 Varieties',
      startingPrice: '₹120',
      desc: 'Royal Hyderabadi chicken dum biryani, spicy fry piece biryani, lollipop biryani, and tender mutton biryani.'
    },
    {
      id: 'veg-pizzas',
      name: 'Handcrafted Veg Pizzas',
      icon: '🍕',
      coverImg: 'assets/images/pizza_margherita.jpg',
      itemCount: '8 Varieties • 4pc / 6pc',
      startingPrice: '₹150',
      desc: 'Stone-baked thin crust pizzas with melted mozzarella, fresh basil, mushrooms, golden corn, and spiced paneer.'
    },
    {
      id: 'chicken-pizzas',
      name: 'Chicken Pizzas',
      icon: '🍕',
      coverImg: 'assets/images/pizza_chicken_classic.jpg',
      itemCount: '5 Varieties • 4pc / 6pc',
      startingPrice: '₹180',
      desc: 'Loaded artisan pizzas with tandoori chicken tikka, sweet & smoky BBQ chicken, and triple-cheese supreme.'
    },
    {
      id: 'chinese',
      name: 'Indo-Chinese Starters',
      icon: '🥢',
      coverImg: 'assets/images/chinese_lollipop.jpg',
      itemCount: '6 Varieties',
      startingPrice: '₹190',
      desc: 'Crispy drums of heaven chicken lollipops, chilli chicken, Chicken 65, chicken Manchurian, and fiery dragon chicken.'
    },
    {
      id: 'fried-rice',
      name: 'Fried Rice & Starters',
      icon: '🍚',
      coverImg: 'assets/images/chinese_fried_rice.jpg',
      itemCount: '7 Varieties',
      startingPrice: '₹90',
      desc: 'Wok-tossed aromatic fried rice, sizzling chilli paneer cubes, and crispy Gobi Manchurian with fresh spring onions.'
    },
    {
      id: 'curries-rotis',
      name: 'Curries & Fresh Rotis',
      icon: '🥘',
      coverImg: 'assets/images/curry_butter_chicken.jpg',
      itemCount: '15 Varieties',
      startingPrice: '₹20',
      desc: 'Rich velvety butter chicken, paneer butter masala, freshly baked butter naan straight from tandoor, and rumali rotis.'
    },
    {
      id: 'ice-creams',
      name: 'Ice Cream Sundaes',
      icon: '🍨',
      coverImg: 'assets/images/ice_butterscotch.jpg',
      itemCount: '8 Flavours',
      startingPrice: '₹100',
      desc: 'Creamy scoops of Butter Scotch, Pistachio green, Black Currant lavender, rich chocolate, and caramel nuts.'
    },
    {
      id: 'milkshakes',
      name: 'Thick Milk Shakes',
      icon: '🥤',
      coverImg: 'assets/images/shake_oreo.jpg',
      itemCount: '9 Flavours',
      startingPrice: '₹120',
      desc: 'Chilled gourmet thick shakes: classic Vanilla, Strawberry, golden Butter Scotch, dark Double Chocolate, and Oreo.'
    },
    {
      id: 'soft-drinks',
      name: 'Chilled Beverages',
      icon: '🥤',
      coverImg: 'assets/images/drink_campa.jpg',
      itemCount: '5 Chilled Bottles',
      startingPrice: 'At MRP',
      desc: 'Refreshing ice-cold bottled drinks: Campa Cola, Thums Up, Coca-Cola, Sprite, and non-alcoholic Coolberg.'
    }
  ];

  /* ==========================================================================
     2. COMPLETE RFC MENU DATA (118 ITEMS WITH PORTION/QUANTITY SELECTORS)
     ========================================================================== */
  const menuData = [
    // --- PopCorn (Consolidated Card with Regular & Large Portion Selector) ---
    {
      id: 'pop-corn',
      code: '16/17',
      name: 'Chicken Popcorn',
      category: 'strips-popcorn',
      type: 'non-veg',
      price: 120,
      variants: [
        { label: 'Regular (R)', price: 120 },
        { label: 'Large (L)', price: 150 }
      ],
      img: 'assets/images/popcorn_regular.jpg',
      badge: 'Crunchy Bestseller'
    },

    // --- Strips (Consolidated Card with 4, 5, 6, 8, 10 pc Quantity Selector) ---
    {
      id: 'chk-strips',
      code: '18-21',
      name: 'Crispy Chicken Strips',
      category: 'strips-popcorn',
      type: 'non-veg',
      price: 160,
      variants: [
        { label: '4 Strips', price: 160 },
        { label: '5 pc Strips', price: 200 },
        { label: '6 Strips', price: 240 },
        { label: '8 Strips', price: 320 },
        { label: '10 Strips', price: 380 }
      ],
      img: 'assets/images/chicken_strips.jpg',
      badge: 'KFC Style'
    },

    // --- French Fries (Page 9) ---
    { id: 'fry-22', code: '22', name: 'Classic Salt Fries', category: 'fries', type: 'veg', price: 90, img: 'assets/images/fries_salt.jpg' },
    { id: 'fry-23', code: '23', name: 'Peri Peri Fries', category: 'fries', type: 'veg', price: 90, img: 'assets/images/fries_periperi.jpg', badge: 'Hot & Spicy' },
    { id: 'fry-24', code: '24', name: 'Cajun Fries', category: 'fries', type: 'veg', price: 90, img: 'assets/images/fries_cajun.jpg' },
    { id: 'fry-mini', code: 'Mini', name: 'Mini Fries', category: 'fries', type: 'veg', price: 70, img: 'assets/images/french_fries.jpg' },

    // --- Veg Burgers (Page 8) ---
    { id: 'brg-25', code: '25', name: 'Veg Burger', category: 'veg-burgers', type: 'veg', price: 80, img: 'assets/images/burger_veg.jpg' },
    { id: 'brg-26', code: '26', name: 'Veg Tikka Burger', category: 'veg-burgers', type: 'veg', price: 80, img: 'assets/images/burger_veg_tikka.jpg' },
    { id: 'brg-27', code: '27', name: 'Veg BBQ Burger', category: 'veg-burgers', type: 'veg', price: 80, img: 'assets/images/burger_veg_bbq.jpg' },
    { id: 'brg-28', code: '28', name: 'Paneer Burger', category: 'veg-burgers', type: 'veg', price: 100, img: 'assets/images/burger_paneer.jpg' },
    { id: 'brg-29', code: '29', name: 'BBQ Paneer', category: 'veg-burgers', type: 'veg', price: 100, img: 'assets/images/burger_bbq_paneer.jpg' },
    { id: 'brg-30', code: '30', name: 'Paneer Tikka', category: 'veg-burgers', type: 'veg', price: 100, img: 'assets/images/burger_paneer_tikka.jpg' },

    // --- Chicken Burgers (Page 8) ---
    { id: 'brg-31', code: '31', name: 'Chicken Burger', category: 'chicken-burgers', type: 'non-veg', price: 100, img: 'assets/images/burger_chicken.jpg', badge: 'KFC Style' },
    { id: 'brg-32', code: '32', name: 'BBQ Chicken Burger', category: 'chicken-burgers', type: 'non-veg', price: 100, img: 'assets/images/burger_bbq_chicken.jpg' },
    { id: 'brg-34', code: '34', name: 'Chicken Tikka Burger', category: 'chicken-burgers', type: 'non-veg', price: 100, img: 'assets/images/burger_chicken_tikka.jpg' },
    { id: 'brg-35', code: '35', name: 'RFC Spl. Burger', category: 'chicken-burgers', type: 'non-veg', price: 120, img: 'assets/images/burger_rfc_special.jpg', badge: 'Chef Special' },

    // --- Veg Wraps (Page 7) ---
    { id: 'wrp-38', code: '38', name: 'Veg Wrap', category: 'veg-wraps', type: 'veg', price: 80, img: 'assets/images/wrap_veg.jpg' },
    { id: 'wrp-39', code: '39', name: 'Veg Tikka Wrap', category: 'veg-wraps', type: 'veg', price: 80, img: 'assets/images/wrap_veg_tikka.jpg' },
    { id: 'wrp-40', code: '40', name: 'BBQ Veg Wrap', category: 'veg-wraps', type: 'veg', price: 80, img: 'assets/images/wrap_bbq_veg.jpg' },
    { id: 'wrp-41', code: '41', name: 'Paneer Wrap', category: 'veg-wraps', type: 'veg', price: 100, img: 'assets/images/wrap_paneer.jpg' },
    { id: 'wrp-42', code: '42', name: 'Paneer Tikka Wrap', category: 'veg-wraps', type: 'veg', price: 100, img: 'assets/images/wrap_paneer_tikka.jpg' },
    { id: 'wrp-43', code: '43', name: 'BBQ Paneer Wrap', category: 'veg-wraps', type: 'veg', price: 100, img: 'assets/images/wrap_bbq_paneer.jpg' },

    // --- Shawarma & Chicken Wraps (Page 7) ---
    { id: 'shw-37', code: '37', name: 'Shawarma', category: 'chicken-wraps', type: 'non-veg', price: 90, img: 'assets/images/shawarma_classic.jpg', badge: 'Must Try' },
    { id: 'wrp-44', code: '44', name: 'Chicken Wrap', category: 'chicken-wraps', type: 'non-veg', price: 100, img: 'assets/images/wrap_chicken.jpg' },
    { id: 'wrp-45', code: '45', name: 'BBQ Chicken Wrap', category: 'chicken-wraps', type: 'non-veg', price: 100, img: 'assets/images/wrap_bbq_chicken.jpg' },
    { id: 'wrp-46', code: '46', name: 'Chicken Tikka Wrap', category: 'chicken-wraps', type: 'non-veg', price: 100, img: 'assets/images/wrap_bbq_chicken.jpg' },
    { id: 'wrp-47', code: '47', name: 'EggOmlet Wrap', category: 'chicken-wraps', type: 'egg', price: 100, img: 'assets/images/wrap_egg_omlet.jpg' },
    { id: 'wrp-48', code: '48', name: 'RFC Spl. Wrap', category: 'chicken-wraps', type: 'non-veg', price: 100, img: 'assets/images/wrap_rfc_special.jpg', badge: 'Special' },

    // --- Veg Sandwiches & Bread (Page 6) ---
    { id: 'snd-49', code: '49', name: 'Veg Sandwich', category: 'veg-sandwiches', type: 'veg', price: 80, img: 'assets/images/sandwich_veg.jpg' },
    { id: 'snd-50', code: '50', name: 'Paneer Sandwich', category: 'veg-sandwiches', type: 'veg', price: 80, img: 'assets/images/sandwich_paneer.jpg' },
    { id: 'snd-51', code: '51', name: 'BBQ Paneer Sandwich', category: 'veg-sandwiches', type: 'veg', price: 80, img: 'assets/images/sandwich_bbq_paneer.jpg' },
    { id: 'brd-55', code: '55', name: 'Garlic Cheese Bread 2 pc', category: 'veg-sandwiches', type: 'veg', price: 120, img: 'assets/images/garlic_bread.jpg', badge: 'Cheesy Pull' },

    // --- Chicken Sandwiches (Page 6) ---
    { id: 'snd-52', code: '52', name: 'Chicken Sandwich', category: 'chicken-sandwiches', type: 'non-veg', price: 100, img: 'assets/images/sandwich_chicken.jpg' },
    { id: 'snd-53', code: '53', name: 'Chicken Tikka Sandwich', category: 'chicken-sandwiches', type: 'non-veg', price: 100, img: 'assets/images/sandwich_chicken_tikka.jpg' },
    { id: 'snd-54', code: '54', name: 'BBQ Chicken Sandwich', category: 'chicken-sandwiches', type: 'non-veg', price: 100, img: 'assets/images/sandwich_bbq_chicken.jpg' },

    // --- Veg Biryani (Page 5) ---
    { id: 'bir-56', code: '56', name: 'Veg Biryani', category: 'veg-biryani', type: 'veg', price: 170, img: 'assets/images/biryani_veg.jpg' },
    { id: 'bir-pan', code: '00', name: 'Paneer Biryani', category: 'veg-biryani', type: 'veg', price: 200, img: 'assets/images/biryani_paneer.jpg' },
    { id: 'bir-kaju', code: '00', name: 'Kaju Biryani', category: 'veg-biryani', type: 'veg', price: 220, img: 'assets/images/biryani_veg.jpg' },
    { id: 'bir-rh', code: 'Rice-H', name: 'Half Biriyani Rice', category: 'veg-biryani', type: 'veg', price: 70, img: 'assets/images/chinese_fried_rice.jpg' },
    { id: 'bir-rf', code: 'Rice-F', name: 'Full Biriyani Rice', category: 'veg-biryani', type: 'veg', price: 110, img: 'assets/images/chinese_fried_rice.jpg' },

    // --- Chicken & Mutton Biryani (Page 5) ---
    { id: 'bir-57', code: '57', name: 'Chicken Dum Biryani', category: 'chicken-biryani', type: 'non-veg', price: 190, img: 'assets/images/biryani_chicken_dum.jpg', badge: 'Royal Dum' },
    { id: 'bir-175', code: '175', name: 'Fry Piece Biryani', category: 'chicken-biryani', type: 'non-veg', price: 200, img: 'assets/images/biryani_fry_piece.jpg', badge: 'Top Seller' },
    { id: 'bir-176', code: '176', name: 'Lolipop Biryani', category: 'chicken-biryani', type: 'non-veg', price: 200, img: 'assets/images/biryani_lollipop.jpg' },
    { id: 'bir-58', code: '58', name: 'Spl.Chicken Biryani', category: 'chicken-biryani', type: 'non-veg', price: 250, img: 'assets/images/biryani_chicken_dum.jpg', badge: 'Spl' },
    { id: 'bir-59', code: '59', name: 'Family Pack', category: 'chicken-biryani', type: 'non-veg', price: 520, img: 'assets/images/biryani_family.jpg', badge: 'Mega Feast' },
    { id: 'bir-177', code: '177', name: 'Spl.Family Pack', category: 'chicken-biryani', type: 'non-veg', price: 620, img: 'assets/images/biryani_family.jpg', badge: 'Deluxe' },
    { id: 'bir-hd', code: 'Half', name: 'Half Dum Biriyani', category: 'chicken-biryani', type: 'non-veg', price: 120, img: 'assets/images/biryani_chicken_dum.jpg' },
    { id: 'bir-60', code: '60', name: 'Mutton Biryani', category: 'chicken-biryani', type: 'non-veg', price: 310, img: 'assets/images/biryani_mutton.jpg', badge: 'Tender Mutton' },
    { id: 'bir-178', code: '178', name: 'Fry Biryani', category: 'chicken-biryani', type: 'non-veg', price: 310, img: 'assets/images/biryani_mutton.jpg' },
    { id: 'bir-61', code: '61', name: 'Family Pack Mutton', category: 'chicken-biryani', type: 'non-veg', price: 720, img: 'assets/images/biryani_family.jpg', badge: 'Grand Feast' },

    // --- Veg Pizzas (Page 3 - 4pc / 6pc Portion Selector) ---
    { id: 'piz-75', code: '75', name: 'Veg Pizza', category: 'veg-pizzas', type: 'veg', price: 150, variants: [{ label: '4pc', price: 150 }, { label: '6pc', price: 190 }], img: 'assets/images/pizza_veg.jpg' },
    { id: 'piz-76', code: '76', name: 'Paneer Pizza', category: 'veg-pizzas', type: 'veg', price: 170, variants: [{ label: '4pc', price: 170 }, { label: '6pc', price: 210 }], img: 'assets/images/pizza_paneer.jpg' },
    { id: 'piz-77', code: '77', name: 'Mushrom Pizza', category: 'veg-pizzas', type: 'veg', price: 170, variants: [{ label: '4pc', price: 170 }, { label: '6pc', price: 190 }], img: 'assets/images/pizza_mushroom.jpg' },
    { id: 'piz-78', code: '78', name: 'Margarite Pizza', category: 'veg-pizzas', type: 'veg', price: 170, variants: [{ label: '4pc', price: 170 }, { label: '6pc', price: 190 }], img: 'assets/images/pizza_margherita.jpg' },
    { id: 'piz-79', code: '79', name: 'Sweet Corn Pizza', category: 'veg-pizzas', type: 'veg', price: 170, variants: [{ label: '4pc', price: 170 }, { label: '6pc', price: 200 }], img: 'assets/images/pizza_corn.jpg' },
    { id: 'piz-80', code: '80', name: 'Cheesy Tomato Pizza', category: 'veg-pizzas', type: 'veg', price: 170, variants: [{ label: '4pc', price: 170 }, { label: '6pc', price: 190 }], img: 'assets/images/pizza_margherita.jpg' },
    { id: 'piz-81', code: '81', name: 'BBQ Paneer Pizza', category: 'veg-pizzas', type: 'veg', price: 170, variants: [{ label: '4pc', price: 170 }, { label: '6pc', price: 220 }], img: 'assets/images/pizza_paneer.jpg' },
    { id: 'piz-82', code: '82', name: 'RFC Spl.Veg Pizza', category: 'veg-pizzas', type: 'veg', price: 200, variants: [{ label: '4pc', price: 200 }, { label: '6pc', price: 250 }], img: 'assets/images/pizza_supreme.jpg', badge: 'Loaded Veg' },

    // --- Chicken Pizzas (Page 3 - 4pc / 6pc Portion Selector) ---
    { id: 'piz-84', code: '84', name: 'Chicken Pizza', category: 'chicken-pizzas', type: 'non-veg', price: 180, variants: [{ label: '4pc', price: 180 }, { label: '6pc', price: 250 }], img: 'assets/images/pizza_chicken_classic.jpg' },
    { id: 'piz-85', code: '85', name: 'Chicken Tikka Pizza', category: 'chicken-pizzas', type: 'non-veg', price: 180, variants: [{ label: '4pc', price: 180 }, { label: '6pc', price: 260 }], img: 'assets/images/pizza_chicken_tikka.jpg', badge: 'Tandoori' },
    { id: 'piz-86', code: '86', name: 'BBQ Chicken Pizz', category: 'chicken-pizzas', type: 'non-veg', price: 180, variants: [{ label: '4pc', price: 180 }, { label: '6pc', price: 260 }], img: 'assets/images/pizza_chicken_bbq.jpg' },
    { id: 'piz-87', code: '87', name: 'RFC Chicken Pizza', category: 'chicken-pizzas', type: 'non-veg', price: 220, variants: [{ label: '4pc', price: 220 }, { label: '6pc', price: 300 }], img: 'assets/images/pizza_rfc_chicken.jpg', badge: 'RFC Special' },
    { id: 'piz-88', code: '88', name: 'Supreme Chicken', category: 'chicken-pizzas', type: 'non-veg', price: 280, variants: [{ label: '4pc', price: 280 }, { label: '6pc', price: 380 }], img: 'assets/images/pizza_supreme.jpg', badge: 'Triple Cheese' },

    // --- Chinese Starters (Page 4) ---
    { id: 'chn-62', code: '62', name: 'Chicken Lollipop', category: 'chinese', type: 'non-veg', price: 190, img: 'assets/images/chinese_lollipop.jpg', badge: 'Fan Favorite' },
    { id: 'chn-63', code: '63', name: 'Chilli Chicken', category: 'chinese', type: 'non-veg', price: 200, img: 'assets/images/chinese_chilli_chicken.jpg', badge: 'Spicy Glaze' },
    { id: 'chn-64', code: '64', name: 'Chicken 65', category: 'chinese', type: 'non-veg', price: 200, img: 'assets/images/chinese_chicken_65.jpg', badge: 'Crispy Red' },
    { id: 'chn-65', code: '65', name: 'Chicken Manchuria', category: 'chinese', type: 'non-veg', price: 200, img: 'assets/images/chinese_chicken_manchuria.jpg' },
    { id: 'chn-66', code: '66', name: 'Dragon Chicken', category: 'chinese', type: 'non-veg', price: 230, img: 'assets/images/chinese_dragon_chicken.jpg', badge: 'Hot & Fiery' },
    { id: 'chn-67', code: '67', name: 'Chicken 555', category: 'chinese', type: 'non-veg', price: 230, img: 'assets/images/chinese_chicken_65.jpg' },

    // --- Fried Rice & Paneer (Page 4) ---
    { id: 'frc-68', code: '68', name: 'Veg Fried Rice', category: 'fried-rice', type: 'veg', price: 90, img: 'assets/images/chinese_fried_rice.jpg' },
    { id: 'frc-69', code: '69', name: 'Egg Fried Rice', category: 'fried-rice', type: 'egg', price: 120, img: 'assets/images/chinese_fried_rice.jpg' },
    { id: 'frc-70', code: '70', name: 'Paneer Fried Rice', category: 'fried-rice', type: 'veg', price: 140, img: 'assets/images/chinese_fried_rice.jpg' },
    { id: 'frc-71', code: '71', name: 'Chicken Fried Rice', category: 'fried-rice', type: 'non-veg', price: 140, img: 'assets/images/chinese_fried_rice.jpg', badge: 'Wok Tossed' },
    { id: 'frc-72', code: '72', name: 'Jeera Rice', category: 'fried-rice', type: 'veg', price: 140, img: 'assets/images/chinese_fried_rice.jpg' },
    { id: 'pan-73', code: '73', name: 'Chilli Paneer', category: 'fried-rice', type: 'veg', price: 200, img: 'assets/images/chinese_chilli_paneer.jpg', badge: 'Sizzling' },
    { id: 'pan-74', code: '74', name: 'Gobi Manchurian', category: 'fried-rice', type: 'veg', price: 140, img: 'assets/images/chinese_gobi_manchurian.jpg', badge: 'Crispy Gobi' },

    // --- Curries & Rotis (Page 2 - Authentic Roti Photos!) ---
    { id: 'cur-180', code: '180', name: 'Mix Veg Curries', category: 'curries-rotis', type: 'veg', price: 170, img: 'assets/images/curry_paneer_butter.jpg' },
    { id: 'cur-181', code: '181', name: 'Paneer Butter Masala', category: 'curries-rotis', type: 'veg', price: 200, img: 'assets/images/curry_paneer_butter.jpg', badge: 'Rich Gravy' },
    { id: 'cur-182', code: '182', name: 'Kaju Curry', category: 'curries-rotis', type: 'veg', price: 220, img: 'assets/images/curry_paneer_butter.jpg' },
    { id: 'cur-183', code: '183', name: 'Kaju Paneer', category: 'curries-rotis', type: 'veg', price: 220, img: 'assets/images/curry_paneer_butter.jpg' },
    { id: 'cur-184', code: '184', name: 'Chicken Curry(Bone)', category: 'curries-rotis', type: 'non-veg', price: 190, img: 'assets/images/curry_chicken_bone.jpg' },
    { id: 'cur-185', code: '185', name: 'Chicken Curry(Boneless)', category: 'curries-rotis', type: 'non-veg', price: 210, img: 'assets/images/curry_butter_chicken.jpg' },
    { id: 'cur-186', code: '186', name: 'Butter Chicken', category: 'curries-rotis', type: 'non-veg', price: 210, img: 'assets/images/curry_butter_chicken.jpg', badge: 'Creamy Delicacy' },
    { id: 'cur-187', code: '187', name: 'Chicken Hyderabadi', category: 'curries-rotis', type: 'non-veg', price: 240, img: 'assets/images/curry_chicken_bone.jpg' },
    { id: 'cur-188', code: '188', name: 'Chicken Mughlai', category: 'curries-rotis', type: 'non-veg', price: 240, img: 'assets/images/curry_butter_chicken.jpg' },
    { id: 'cur-189', code: '189', name: 'Chicken Afghani', category: 'curries-rotis', type: 'non-veg', price: 240, img: 'assets/images/curry_butter_chicken.jpg' },
    { id: 'rot-190', code: '190', name: 'Roti', category: 'curries-rotis', type: 'veg', price: 20, img: 'assets/images/roti_tandoori.jpg' },
    { id: 'rot-191', code: '191', name: 'Butter Naan', category: 'curries-rotis', type: 'veg', price: 35, img: 'assets/images/roti_butter_naan.jpg', badge: 'Fresh Tandoor' },
    { id: 'rot-192', code: '192', name: 'Rumali Roti', category: 'curries-rotis', type: 'veg', price: 20, img: 'assets/images/roti_rumali.jpg' },
    { id: 'rot-193', code: '193', name: 'Pulka', category: 'curries-rotis', type: 'veg', price: 20, img: 'assets/images/roti_tandoori.jpg' },
    { id: 'rot-194', code: '194', name: 'Wrap', category: 'curries-rotis', type: 'veg', price: 20, img: 'assets/images/roti_rumali.jpg' },

    // --- Ice Creams (Page 1) ---
    { id: 'ice-104', code: '104', name: 'Venilla', category: 'ice-creams', type: 'veg', price: 100, img: 'assets/images/ice_vanilla.jpg' },
    { id: 'ice-105', code: '105', name: 'Strawberry', category: 'ice-creams', type: 'veg', price: 100, img: 'assets/images/ice_strawberry.jpg' },
    { id: 'ice-106', code: '106', name: 'Butter Scotch', category: 'ice-creams', type: 'veg', price: 120, img: 'assets/images/ice_butterscotch.jpg', badge: 'Golden Caramel' },
    { id: 'ice-107', code: '107', name: 'Chocolate', category: 'ice-creams', type: 'veg', price: 120, img: 'assets/images/ice_chocolate.jpg' },
    { id: 'ice-108', code: '108', name: 'Pista Nuts', category: 'ice-creams', type: 'veg', price: 130, img: 'assets/images/ice_pista.jpg', badge: 'Pistachio Green' },
    { id: 'ice-109', code: '109', name: 'Black Currant', category: 'ice-creams', type: 'veg', price: 130, img: 'assets/images/ice_blackcurrant.jpg', badge: 'Lavender Berry' },
    { id: 'ice-110', code: '110', name: 'Dry Fruit', category: 'ice-creams', type: 'veg', price: 150, img: 'assets/images/ice_dryfruit.jpg' },
    { id: 'ice-145', code: '145', name: 'Caramel Nuts', category: 'ice-creams', type: 'veg', price: 150, img: 'assets/images/ice_caramel.jpg' },

    // --- Milk Shakes (Page 1) ---
    { id: 'shk-111', code: '111', name: 'Venilla Shake', category: 'milkshakes', type: 'veg', price: 120, img: 'assets/images/shake_vanilla.jpg', badge: 'Classic White' },
    { id: 'shk-112', code: '112', name: 'Strawberry Shake', category: 'milkshakes', type: 'veg', price: 120, img: 'assets/images/shake_strawberry.jpg', badge: 'Berry Fresh' },
    { id: 'shk-113', code: '113', name: 'Butter Scotch Shake', category: 'milkshakes', type: 'veg', price: 140, img: 'assets/images/shake_butterscotch.jpg', badge: 'Golden Crunch' },
    { id: 'shk-114', code: '114', name: 'Chocolate Shake', category: 'milkshakes', type: 'veg', price: 140, img: 'assets/images/shake_chocolate.jpg', badge: 'Choco Delish' },
    { id: 'shk-115', code: '115', name: 'Double Chocolate', category: 'milkshakes', type: 'veg', price: 140, img: 'assets/images/shake_double_chocolate.jpg', badge: 'Dark Cocoa' },
    { id: 'shk-116', code: '116', name: 'Pista Shake', category: 'milkshakes', type: 'veg', price: 140, img: 'assets/images/shake_pista.jpg', badge: 'Nutty Green' },
    { id: 'shk-117', code: '117', name: 'Black Currant Shake', category: 'milkshakes', type: 'veg', price: 150, img: 'assets/images/shake_blackcurrant.jpg', badge: 'Berry Blast' },
    { id: 'shk-118', code: '118', name: 'Oreo Shake', category: 'milkshakes', type: 'veg', price: 150, img: 'assets/images/shake_oreo.jpg', badge: 'Cookies & Cream' },
    { id: 'shk-119', code: '119', name: 'Dry Fruit Shake', category: 'milkshakes', type: 'veg', price: 150, img: 'assets/images/shake_dryfruit.jpg', badge: 'Royal Almond' },

    // --- Soft Drinks (Authentic Bottle Photos) ---
    { id: 'drk-campa', code: 'DRK-1', name: 'Campa', category: 'soft-drinks', type: 'veg', price: null, awaitingPrice: true, img: 'assets/images/drink_campa.jpg', badge: 'Bottle' },
    { id: 'drk-coke', code: 'DRK-2', name: 'Coca-Cola', category: 'soft-drinks', type: 'veg', price: null, awaitingPrice: true, img: 'assets/images/drink_coke.jpg', badge: 'Chilled Bottle' },
    { id: 'drk-thumsup', code: 'DRK-3', name: 'Thums Up', category: 'soft-drinks', type: 'veg', price: null, awaitingPrice: true, img: 'assets/images/drink_thumsup.jpg', badge: 'Toofani Bottle' },
    { id: 'drk-sprite', code: 'DRK-4', name: 'Sprite', category: 'soft-drinks', type: 'veg', price: null, awaitingPrice: true, img: 'assets/images/drink_sprite.jpg', badge: 'Lime Bottle' },
    { id: 'drk-coolberg', code: 'DRK-5', name: 'Coolberg', category: 'soft-drinks', type: 'veg', price: null, awaitingPrice: true, img: 'assets/images/drink_coolberg.jpg', badge: 'Malt Bottle' }
  ];

  /* ==========================================================================
     3. GORGEOUS FOOD SHOWCASE GALLERY (BROWSER PHOTOGRAPHY)
     ========================================================================== */
  const galleryItems = [
    { title: 'Crispy Fried Chicken Strips & Popcorn', category: 'chicken', src: 'assets/images/chicken_strips.jpg', desc: 'Golden crunchy chicken tenders fried fresh on every order' },
    { title: 'Royal Hyderabadi Chicken Dum Biryani', category: 'biryani', src: 'assets/images/biryani_chicken_dum.jpg', desc: 'Slow-cooked aromatic basmati rice infused with rich spices & saffron' },
    { title: 'KFC-Style Gourmet Chicken Burger', category: 'burgers', src: 'assets/images/burger_chicken.jpg', desc: 'Crispy double fried patty with melted cheddar cheese and spicy mayo' },
    { title: 'Stone-Baked Handcrafted Pizzas', category: 'pizza', src: 'assets/images/pizza_chicken_classic.jpg', desc: 'Bubble-crust pizza topped with seasoned chicken, peppers & mozzarella' },
    { title: 'Golden Peri Peri & Classic Salt Fries', category: 'sides', src: 'assets/images/fries_periperi.jpg', desc: 'Crisp hot french fries tossed in special RFC house seasonings' },
    { title: 'Authentic Chicken Shawarma & Wraps', category: 'wraps', src: 'assets/images/shawarma_classic.jpg', desc: 'Marinated shredded chicken wrapped with garlic toum & pickled veggies' },
    { title: 'Sizzling Indo-Chinese Chicken Lollipop', category: 'chicken', src: 'assets/images/chinese_lollipop.jpg', desc: 'Drums of heaven fried to perfection with tangy Schezwan dip' },
    { title: 'Rich Tender Mutton Dum Biryani', category: 'biryani', src: 'assets/images/biryani_mutton.jpg', desc: 'Fall-off-the-bone succulent mutton pieces slow-cooked to perfection' },
    { title: 'Thick Gourmet Shakes (Vanilla, Choco, Berry)', category: 'shakes', src: 'assets/images/shake_oreo.jpg', desc: 'Creamy Oreo, chocolate, and fruit milkshakes with whipped toppings' },
    { title: 'Butter Chicken & Tandoori Naan', category: 'curries', src: 'assets/images/curry_butter_chicken.jpg', desc: 'Velvety makhani gravy paired with hot butter naan straight from tandoor' }
  ];

  /* ==========================================================================
     4. CART & MENU STATE
     ========================================================================== */
  let cart = [];
  try {
    const saved = localStorage.getItem('rfc_cart');
    if (saved) {
      cart = JSON.parse(saved);
      if (!Array.isArray(cart)) cart = [];
      cart.forEach(item => {
        if (item.selected === undefined) item.selected = true;
      });
    }
  } catch (e) {
    cart = [];
  }

  let activeCategory = 'all';
  let activeDiet = 'all';
  let searchQuery = '';
  let orderType = 'takeaway';
  let deliveryDistanceKm = 3;
  const baseDeliveryFee = 25;
  const perKmFee = 5;
  const maxDeliveryRadiusKm = 20;

  // DOM Elements
  const menuGrid = document.getElementById('menuGrid');
  const menuSearchInput = document.getElementById('menuSearchInput');
  const categoryPillsContainer = document.getElementById('categoryPills');
  const dietaryFilterBtns = document.querySelectorAll('.diet-filter-btn');

  // Cart Drawer Elements
  const cartToggleBtn = document.getElementById('cartToggleBtn');
  const floatingCartBtn = document.getElementById('floatingCartBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartDrawerOverlay = document.getElementById('cartDrawerOverlay');
  const cartCloseBtn = document.getElementById('cartCloseBtn');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartEmptyMsg = document.getElementById('cartEmptyMsg');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const cartDeliveryRow = document.getElementById('cartDeliveryRow');
  const cartDeliveryFeeEl = document.getElementById('cartDeliveryFee');
  const cartTotalEl = document.getElementById('cartTotal');
  const cartBadgeCounts = document.querySelectorAll('.cart-badge-count');
  const cartSubmitBtn = document.getElementById('cartSubmitBtn');

  // Customer Checkout Details
  const orderTypeButtons = document.querySelectorAll('.order-type-btn');
  const deliveryAddressGroup = document.getElementById('deliveryAddressGroup');
  const deliveryDistanceGroup = document.getElementById('deliveryDistanceGroup');
  const deliveryDistanceInput = document.getElementById('deliveryDistanceInput');
  const distanceStatusMsg = document.getElementById('distanceStatusMsg');
  const custNameInput = document.getElementById('custName');
  const custPhoneInput = document.getElementById('custPhone');
  const custAddressInput = document.getElementById('custAddress');
  const custNotesInput = document.getElementById('custNotes');

  // Modals
  const reviewModal = document.getElementById('reviewModal');
  const reviewModalClose = document.getElementById('reviewModalClose');
  const reviewDetailsBox = document.getElementById('reviewDetailsBox');
  const confirmWhatsAppBtn = document.getElementById('confirmWhatsAppBtn');
  const confirmSmsBtn = document.getElementById('confirmSmsBtn');
  const confirmDirectOrderBtn = document.getElementById('confirmDirectOrderBtn');
  const receiptModal = document.getElementById('receiptModal');
  const receiptModalClose = document.getElementById('receiptModalClose');
  const receiptContentBox = document.getElementById('receiptContentBox');

  // Lightbox
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let currentLightboxIndex = 0;

  // Header & Mobile Nav
  const mainHeader = document.getElementById('mainHeader');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');

  /* ==========================================================================
     DIETARY FILTER HELPER
     Requirement: In Non-Veg filter, include milkshakes, soft drinks & ice creams
     ========================================================================== */
  function matchesDiet(item, diet) {
    if (diet === 'all') return true;
    if (diet === 'veg') return item.type === 'veg';
    if (diet === 'non-veg') {
      const isBeverageOrDessert = (
        item.category === 'milkshakes' ||
        item.category === 'soft-drinks' ||
        item.category === 'ice-creams'
      );
      return item.type === 'non-veg' || isBeverageOrDessert;
    }
    return true;
  }

  /* ==========================================================================
     5. RENDER MENU ITEMS (CATEGORY GROUP CARDS & SUB-PAGE NAVIGATION)
     ========================================================================== */
  function renderMenu() {
    if (!menuGrid) return;

    // SCENARIO 1: USER IS SEARCHING DIRECTLY
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      const filtered = menuData.filter(item => {
        if (!matchesDiet(item, activeDiet)) return false;
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesCode = item.code.toLowerCase().includes(q);
        const matchesCategory = item.category.toLowerCase().includes(q);
        return matchesName || matchesCode || matchesCategory;
      });

      if (filtered.length === 0) {
        menuGrid.innerHTML = `
          <div class="empty-menu-state">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <h3>No matching food items found for "${escapeHtml(searchQuery)}"</h3>
            <p>Try searching for a different dish name or <button class="btn-clear-search" onclick="window.clearMenuSearch()">reset search</button>.</p>
          </div>
        `;
        return;
      }

      menuGrid.innerHTML = `
        <div class="menu-search-banner">
          <span>Found <strong>${filtered.length}</strong> matching dishes for "<strong>${escapeHtml(searchQuery)}</strong>"</span>
          <button class="btn-clear-search" onclick="window.clearMenuSearch()">Clear Search</button>
        </div>
        ${filtered.map(item => renderFoodCard(item)).join('')}
      `;
      return;
    }

    // SCENARIO 2: ALL CATEGORIES OVERVIEW (FAST-FOOD CATALOG VIEW)
    if (activeCategory === 'all') {
      menuGrid.innerHTML = categoryGroups.map(cat => {
        const matchingItems = menuData.filter(item => {
          if (item.category !== cat.id) return false;
          return matchesDiet(item, activeDiet);
        });

        if (activeDiet !== 'all' && matchingItems.length === 0) return '';

        return `
          <div class="category-group-card" onclick="window.openCategoryPage('${cat.id}')">
            <div class="category-group-img-wrap">
              <img src="${cat.coverImg}" alt="${cat.name}" loading="lazy" onerror="this.src='assets/images/hero_feast.jpg'">
              <span class="category-group-badge">${cat.itemCount}</span>
            </div>
            <div class="category-group-body">
              <h3 class="category-group-title">${cat.icon} ${cat.name}</h3>
              <p class="category-group-desc">${cat.desc}</p>
              <div class="category-group-footer">
                <span class="category-group-price-hint">Starting from ${cat.startingPrice}</span>
                <button class="category-group-btn" aria-label="Explore ${cat.name}">
                  <span>Explore Items</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        `;
      }).filter(Boolean).join('');
      return;
    }

    // SCENARIO 3: DEDICATED SUB-PAGE VIEW FOR A SPECIFIC CATEGORY
    const currentGroup = categoryGroups.find(c => c.id === activeCategory);
    const categoryTitle = currentGroup ? `${currentGroup.icon} ${currentGroup.name}` : formatCategory(activeCategory);

    const categoryItems = menuData.filter(item => {
      if (item.category !== activeCategory) return false;
      return matchesDiet(item, activeDiet);
    });

    const headerHtml = `
      <div class="menu-subpage-header">
        <button class="btn-back-menu" onclick="window.backToCategories()">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span>← Back to All Categories</span>
        </button>
        <div class="subpage-title-wrap">
          <h3 class="subpage-title">${categoryTitle}</h3>
          <span class="subpage-count">(${categoryItems.length} items available)</span>
        </div>
      </div>
    `;

    if (categoryItems.length === 0) {
      menuGrid.innerHTML = `
        ${headerHtml}
        <div class="empty-menu-state" style="grid-column: 1 / -1;">
          <h3>No items in this category match the "${activeDiet.toUpperCase()}" filter</h3>
          <p>Please switch your diet toggle to All Items or explore other categories.</p>
        </div>
      `;
      return;
    }

    menuGrid.innerHTML = `
      ${headerHtml}
      ${categoryItems.map(item => renderFoodCard(item)).join('')}
    `;
  }

  /* Helper to render an individual Food Card */
  /* Helper to render an individual Food Card */
  function renderFoodCard(item) {
    const isAwaitingPrice = item.awaitingPrice === true;
    const hasVariants = Array.isArray(item.variants) && item.variants.length > 0;

    let activeVariant = null;
    let unitPrice = item.price;

    if (hasVariants) {
      const matchInCart = cart.find(c => c.id === item.id);
      activeVariant = matchInCart ? matchInCart.variant : item.variants[0].label;
      const v = item.variants.find(varItem => varItem.label === activeVariant) || item.variants[0];
      unitPrice = v.price;
    }

    const currentCartKey = activeVariant ? `${item.id}_${activeVariant}` : item.id;
    const inCart = cart.find(c => c.cartKey === currentCartKey);

    let priceDisplay = '';
    if (isAwaitingPrice) {
      priceDisplay = `<span class="food-price awaiting">Price on confirmation</span>`;
    } else if (hasVariants) {
      priceDisplay = `
        <div class="food-price-wrap">
          <span class="food-price" id="price-val-${item.id}">₹${unitPrice}</span>
          <select class="food-variant-select" data-item-id="${item.id}" onchange="window.handleVariantChange('${item.id}', this.value)">
            ${item.variants.map(v => `<option value="${v.label}" ${v.label === activeVariant ? 'selected' : ''}>${v.label} - ₹${v.price}</option>`).join('')}
          </select>
        </div>
      `;
    } else {
      priceDisplay = `<span class="food-price" id="price-val-${item.id}">₹${item.price}</span>`;
    }

    // Dynamic item bill calculation tag according to quantity
    let cardTotalBillHtml = '';
    if (!isAwaitingPrice && inCart) {
      const itemBill = inCart.price * inCart.qty;
      cardTotalBillHtml = `
        <div class="card-item-total-tag" id="card-total-tag-${item.id}">
          <span>Item Bill:</span>
          <strong>₹${itemBill}</strong>
          <span class="calc-note">(${inCart.qty} × ₹${inCart.price})</span>
        </div>
      `;
    } else if (!isAwaitingPrice) {
      cardTotalBillHtml = `<div class="card-item-total-tag" id="card-total-tag-${item.id}" style="display:none;"></div>`;
    }

    let buttonOrQty = '';
    let directOrderBtnHtml = '';

    if (isAwaitingPrice) {
      buttonOrQty = `
        <button class="btn btn-call" style="font-size: 0.85rem; padding: 6px 12px; width: 100%;" onclick="window.askDrinkPrice('${escapeHtml(item.name)}')">
          Enquire MRP
        </button>
      `;
      directOrderBtnHtml = '';
    } else if (inCart) {
      buttonOrQty = `
        <div class="qty-control-inline" id="card-qty-ctrl-${item.id}">
          <button type="button" class="qty-btn-inline" onclick="window.changeItemQty('${inCart.cartKey}', -1)" title="Decrease quantity">-</button>
          <span class="qty-number-inline">${inCart.qty}</span>
          <button type="button" class="qty-btn-inline" onclick="window.changeItemQty('${inCart.cartKey}', 1)" title="Increase quantity">+</button>
        </div>
      `;
      const itemBill = inCart.price * inCart.qty;
      directOrderBtnHtml = `
        <button type="button" class="direct-order-btn in-cart" id="card-direct-btn-${item.id}" onclick="window.directOrder('${item.id}')" title="Directly order ${inCart.qty} item(s)">
          <span>⚡ Direct Order</span>
          <span class="btn-price-pill">₹${itemBill}</span>
        </button>
      `;
    } else {
      buttonOrQty = `
        <button type="button" class="add-to-cart-btn" onclick="window.addToCartById('${item.id}')" title="Add to Cart">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add
        </button>
      `;
      directOrderBtnHtml = `
        <button type="button" class="direct-order-btn" id="card-direct-btn-${item.id}" onclick="window.directOrder('${item.id}')" title="Directly order this item now">
          <span>⚡ Direct Order</span>
        </button>
      `;
    }

    const badgeHtml = item.badge ? `<span class="food-card-badge ${item.badge.includes('Special') || item.badge.includes('Bestseller') || item.badge.includes('KFC') ? 'popular' : ''}">${escapeHtml(item.badge)}</span>` : '';

    return `
      <div class="food-card" id="food-card-${item.id}" data-item-id="${item.id}" data-category="${item.category}">
        <div class="food-card-image-box">
          <img src="${item.img}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.src='assets/images/burger_chicken.jpg'">
          <div class="food-type-icon ${item.type}" title="${item.type.toUpperCase()}"></div>
          ${badgeHtml}
        </div>
        <div class="food-card-body">
          <div class="food-category-label">${formatCategory(item.category)}</div>
          <h4 class="food-card-title">${escapeHtml(item.name)}</h4>
          <div class="food-card-item-code">Menu Item #${item.code}</div>

          <div class="food-card-pricing-block">
            <div class="food-card-price-row">
              ${priceDisplay}
            </div>
            ${cardTotalBillHtml}
          </div>

          <div class="food-card-actions">
            ${buttonOrQty}
            ${directOrderBtnHtml}
          </div>
        </div>
      </div>
    `;
  }

  function formatCategory(cat) {
    const map = {
      'strips-popcorn': 'PopCorn & Strips',
      'fries': 'French Fries',
      'veg-burgers': 'Veg Burgers',
      'chicken-burgers': 'Chicken Burgers',
      'veg-wraps': 'Veg Wraps',
      'chicken-wraps': 'Shawarma & Chicken Wraps',
      'veg-sandwiches': 'Veg Sandwiches & Bread',
      'chicken-sandwiches': 'Chicken Sandwiches',
      'veg-biryani': 'Veg Biryani',
      'chicken-biryani': 'Chicken & Mutton Biryani',
      'veg-pizzas': 'Veg Pizzas',
      'chicken-pizzas': 'Chicken Pizzas',
      'chinese': 'Indo-Chinese Starters',
      'fried-rice': 'Fried Rice & Starters',
      'curries-rotis': 'Curries & Rotis',
      'ice-creams': 'Ice Cream Sundaes',
      'milkshakes': 'Thick Milk Shakes',
      'soft-drinks': 'Chilled Beverages'
    };
    return map[cat] || cat;
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /* Category Navigation Functions */
  window.openCategoryPage = function(catId) {
    activeCategory = catId;
    searchQuery = '';
    if (menuSearchInput) menuSearchInput.value = '';

    const pills = document.querySelectorAll('.category-pill-btn');
    pills.forEach(p => {
      p.classList.toggle('active', p.dataset.category === catId);
    });

    renderMenu();
    scrollToMenu();
  };

  window.backToCategories = function() {
    activeCategory = 'all';
    searchQuery = '';
    if (menuSearchInput) menuSearchInput.value = '';

    const pills = document.querySelectorAll('.category-pill-btn');
    pills.forEach(p => {
      p.classList.toggle('active', p.dataset.category === 'all');
    });

    renderMenu();
    scrollToMenu();
  };

  window.clearMenuSearch = function() {
    searchQuery = '';
    if (menuSearchInput) menuSearchInput.value = '';
    renderMenu();
  };

  window.scrollToSection = function(sectionId) {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    window.closeCart();
    window.closeReviewModal();

    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  window.scrollToMenu = function() {
    window.scrollToSection('menu');
  };

  function scrollToMenu() {
    window.scrollToSection('menu');
  }

  window.handleVariantChange = function(itemId, variantLabel) {
    const item = menuData.find(i => i.id === itemId);
    if (!item || !item.variants) return;
    const v = item.variants.find(varItem => varItem.label === variantLabel);
    if (!v) return;

    const priceEl = document.getElementById(`price-val-${itemId}`);
    if (priceEl) priceEl.innerText = `₹${v.price}`;

    const cartKey = `${item.id}_${variantLabel}`;
    const inCart = cart.find(c => c.cartKey === cartKey);

    const totalTagEl = document.getElementById(`card-total-tag-${itemId}`);
    const directBtnEl = document.getElementById(`card-direct-btn-${itemId}`);

    if (inCart) {
      const itemBill = inCart.price * inCart.qty;
      if (totalTagEl) {
        totalTagEl.style.display = 'inline-flex';
        totalTagEl.innerHTML = `<span>Item Bill:</span> <strong>₹${itemBill}</strong> <span class="calc-note">(${inCart.qty} × ₹${inCart.price})</span>`;
      }
      if (directBtnEl) {
        directBtnEl.className = 'direct-order-btn in-cart';
        directBtnEl.innerHTML = `<span>⚡ Direct Order</span> <span class="btn-price-pill">₹${itemBill}</span>`;
      }
    } else {
      if (totalTagEl) {
        totalTagEl.style.display = 'none';
        totalTagEl.innerHTML = '';
      }
      if (directBtnEl) {
        directBtnEl.className = 'direct-order-btn';
        directBtnEl.innerHTML = `<span>⚡ Direct Order</span>`;
      }
    }
  };

  /* Instant Direct Order from Food Card */
  window.directOrder = function(itemId) {
    const item = menuData.find(i => i.id === itemId);
    if (!item) return;

    if (item.awaitingPrice) {
      window.askDrinkPrice(item.name);
      return;
    }

    let selectedVariant = null;
    let price = item.price;

    if (Array.isArray(item.variants) && item.variants.length > 0) {
      const select = document.querySelector(`.food-variant-select[data-item-id="${itemId}"]`);
      selectedVariant = select ? select.value : item.variants[0].label;
      const v = item.variants.find(varItem => varItem.label === selectedVariant);
      if (v) price = v.price;
    }

    const cartKey = selectedVariant ? `${item.id}_${selectedVariant}` : item.id;
    const displayName = selectedVariant ? `${item.name} (${selectedVariant})` : item.name;

    const existingIndex = cart.findIndex(c => c.cartKey === cartKey);
    if (existingIndex === -1) {
      cart.push({
        cartKey: cartKey,
        id: item.id,
        name: displayName,
        baseName: item.name,
        code: item.code,
        price: price,
        variant: selectedVariant,
        img: item.img,
        qty: 1,
        selected: true
      });
    } else {
      cart[existingIndex].selected = true;
    }

    // Set ONLY this item as selected for instant direct order checkout
    cart.forEach(c => {
      c.selected = (c.cartKey === cartKey);
    });

    saveCart();
    renderMenu();
    updateCartDrawer();
    bumpCartIcon();

    // Open cart drawer immediately
    window.openCart();

    const name = custNameInput ? custNameInput.value.trim() : '';
    const phone = custPhoneInput ? custPhoneInput.value.trim() : '';

    if (name && phone && phone.length >= 10) {
      setTimeout(() => {
        if (cartSubmitBtn && !cartSubmitBtn.disabled) {
          cartSubmitBtn.click();
        }
      }, 250);
    } else {
      showToast(`⚡ Direct Order: "${displayName}" ready! Enter your contact details to submit.`);
      setTimeout(() => {
        if (custNameInput && !name) custNameInput.focus();
        else if (custPhoneInput && !phone) custPhoneInput.focus();
      }, 350);
    }
  };

  window.askDrinkPrice = function(drinkName) {
    showToast(`${drinkName}: Available in bottle at MRP. Call 9705559201 for current stock.`);
  };

  /* ==========================================================================
     6. CART OPERATIONS & SELECTIVE ITEM ORDERING
     ========================================================================== */
  window.addToCartById = function(itemId) {
    const item = menuData.find(i => i.id === itemId);
    if (!item || item.awaitingPrice) return;

    let selectedVariant = null;
    let price = item.price;

    if (Array.isArray(item.variants) && item.variants.length > 0) {
      const select = document.querySelector(`.food-variant-select[data-item-id="${itemId}"]`);
      selectedVariant = select ? select.value : item.variants[0].label;
      const v = item.variants.find(varItem => varItem.label === selectedVariant);
      if (v) price = v.price;
    }

    const cartKey = selectedVariant ? `${item.id}_${selectedVariant}` : item.id;
    const existingIndex = cart.findIndex(c => c.cartKey === cartKey);
    const displayName = selectedVariant ? `${item.name} (${selectedVariant})` : item.name;

    if (existingIndex > -1) {
      cart[existingIndex].qty += 1;
      cart[existingIndex].selected = true; // Ensure re-added item is active
    } else {
      cart.push({
        cartKey: cartKey,
        id: item.id,
        name: displayName,
        baseName: item.name,
        code: item.code,
        price: price,
        variant: selectedVariant,
        img: item.img,
        qty: 1,
        selected: true
      });
    }

    saveCart();
    renderMenu();
    updateCartDrawer();
    showToast(`Added "${displayName}" to cart!`);
    bumpCartIcon();
  };

  window.changeItemQty = function(cartKey, delta) {
    const idx = cart.findIndex(c => c.cartKey === cartKey);
    if (idx === -1) return;

    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }

    saveCart();
    renderMenu();
    updateCartDrawer();
    bumpCartIcon();
  };

  window.removeItemFromCart = function(cartKey) {
    const idx = cart.findIndex(c => c.cartKey === cartKey);
    if (idx > -1) {
      const removed = cart[idx].name;
      cart.splice(idx, 1);
      saveCart();
      renderMenu();
      updateCartDrawer();
      showToast(`Removed "${removed}" from cart.`);
      bumpCartIcon();
    }
  };

  window.toggleCartItemSelection = function(cartKey, isChecked) {
    const item = cart.find(c => c.cartKey === cartKey);
    if (item) {
      item.selected = isChecked;
      saveCart();
      updateCartDrawer();
    }
  };

  window.toggleSelectAllCart = function(isChecked) {
    cart.forEach(item => {
      item.selected = isChecked;
    });
    saveCart();
    updateCartDrawer();
  };

  window.clearCartOrUnselected = function() {
    const hasUnselected = cart.some(i => i.selected === false);
    if (hasUnselected) {
      cart = cart.filter(i => i.selected !== false);
      showToast('Removed unselected items from cart.');
    } else {
      cart = [];
      showToast('Cart cleared.');
    }
    saveCart();
    renderMenu();
    updateCartDrawer();
    bumpCartIcon();
  };

  function getSelectedCartItems() {
    return cart.filter(item => item.selected !== false);
  }

  function saveCart() {
    try {
      localStorage.setItem('rfc_cart', JSON.stringify(cart));
    } catch (e) {
      // Ignore localstorage errors
    }
  }

  function bumpCartIcon() {
    const badges = document.querySelectorAll('.cart-badge');
    badges.forEach(b => {
      b.classList.remove('bump');
      void b.offsetWidth;
      b.classList.add('bump');
    });
  }

  function calculateSubtotal() {
    return getSelectedCartItems().reduce((sum, item) => sum + (item.price * item.qty), 0);
  }

  function calculateDeliveryFee() {
    if (orderType === 'takeaway') return 0;
    if (deliveryDistanceKm <= 0) return baseDeliveryFee;
    return baseDeliveryFee + (Math.max(0, deliveryDistanceKm - 2) * perKmFee);
  }

  function updateCartDrawer() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    cartBadgeCounts.forEach(el => el.innerText = totalCount);

    if (cart.length === 0) {
      if (cartEmptyMsg) cartEmptyMsg.style.display = 'block';
      if (cartItemsList) cartItemsList.innerHTML = '';
      if (cartSubtotalEl) cartSubtotalEl.innerText = '₹0';
      if (cartDeliveryRow) cartDeliveryRow.style.display = 'none';
      if (cartDeliveryFeeEl) cartDeliveryFeeEl.innerText = '₹0';
      if (cartTotalEl) cartTotalEl.innerText = '₹0';
      if (cartSubmitBtn) {
        cartSubmitBtn.disabled = true;
        cartSubmitBtn.innerHTML = `<span>Your Cart is Empty</span>`;
      }
      return;
    }

    if (cartEmptyMsg) cartEmptyMsg.style.display = 'none';

    const selectedItems = getSelectedCartItems();
    const selectedCount = selectedItems.reduce((sum, item) => sum + item.qty, 0);
    const allSelected = cart.length > 0 && selectedItems.length === cart.length;

    const subtotal = calculateSubtotal();
    const deliveryFee = calculateDeliveryFee();
    const grandTotal = selectedItems.length > 0 ? (subtotal + deliveryFee) : 0;

    if (cartItemsList) {
      const selectAllBarHtml = `
        <div class="cart-select-all-bar">
          <label class="cart-select-all-label">
            <input type="checkbox" class="cart-item-checkbox" id="cartSelectAllCheckbox" ${allSelected ? 'checked' : ''} onchange="window.toggleSelectAllCart(this.checked)">
            <span>Select All (${selectedItems.length}/${cart.length} items to order)</span>
          </label>
          <button type="button" class="btn-clear-unselected" onclick="window.clearCartOrUnselected()" style="background:none; border:none; color:var(--primary-red); font-size:0.8rem; font-weight:700; cursor:pointer; text-decoration:underline;">
            ${cart.some(i => i.selected === false) ? 'Remove Unchecked' : 'Clear All'}
          </button>
        </div>
      `;

      const itemsHtml = cart.map(item => {
        const isSelected = item.selected !== false;
        const lineTotal = item.price * item.qty;

        return `
          <div class="cart-item ${isSelected ? 'selected' : 'unselected'}">
            <input type="checkbox" class="cart-item-checkbox" title="Check to include in order" ${isSelected ? 'checked' : ''} onchange="window.toggleCartItemSelection('${item.cartKey}', this.checked)">
            <img src="${item.img}" alt="${escapeHtml(item.name)}" class="cart-item-img" onerror="this.src='assets/images/burger_chicken.jpg'">
            <div class="cart-item-info">
              <h5 class="cart-item-name" style="margin:0 0 2px 0; font-size:0.98rem; font-weight:700; color:var(--dark-charcoal); line-height:1.2;">${escapeHtml(item.name)}</h5>
              <div style="font-size:0.82rem; color:var(--text-secondary);">₹${item.price} each</div>
              <div class="cart-item-calc-total">${isSelected ? `Total: ₹${lineTotal}` : `<span style="text-decoration:none; color:#A0AEC0; font-size:0.8rem;">(Excluded from Bill)</span>`}</div>
            </div>
            <div class="cart-item-controls">
              <button type="button" class="qty-btn-inline" onclick="window.changeItemQty('${item.cartKey}', -1)">-</button>
              <span class="qty-number-inline">${item.qty}</span>
              <button type="button" class="qty-btn-inline" onclick="window.changeItemQty('${item.cartKey}', 1)">+</button>
            </div>
            <button type="button" class="cart-item-delete" onclick="window.removeItemFromCart('${item.cartKey}')" title="Remove item">✕</button>
          </div>
        `;
      }).join('');

      cartItemsList.innerHTML = selectAllBarHtml + itemsHtml;
    }

    if (cartSubtotalEl) cartSubtotalEl.innerText = `₹${subtotal}`;
    
    if (cartDeliveryRow) {
      if (orderType === 'takeaway') {
        cartDeliveryRow.style.display = 'none';
      } else {
        cartDeliveryRow.style.display = 'flex';
        if (cartDeliveryFeeEl) cartDeliveryFeeEl.innerText = `₹${deliveryFee}`;
      }
    }

    if (cartTotalEl) cartTotalEl.innerText = `₹${grandTotal}`;

    if (cartSubmitBtn) {
      if (selectedItems.length === 0) {
        cartSubmitBtn.disabled = true;
        cartSubmitBtn.innerHTML = `<span>Select at least 1 item to order</span>`;
      } else {
        cartSubmitBtn.disabled = false;
        cartSubmitBtn.innerHTML = `
          <span>Review Order (${selectedCount} items • ₹${grandTotal})</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        `;
      }
    }
  }

  /* Global openCart and closeCart functions */
  window.openCart = function() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartDrawerOverlay');
    if (drawer) {
      drawer.classList.add('open');
      drawer.classList.add('active');
    }
    if (overlay) {
      overlay.classList.add('open');
      overlay.classList.add('active');
    }
    document.body.style.overflow = 'hidden';
  };

  window.closeCart = function() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartDrawerOverlay');
    if (drawer) {
      drawer.classList.remove('open');
      drawer.classList.remove('active');
    }
    if (overlay) {
      overlay.classList.remove('open');
      overlay.classList.remove('active');
    }
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  };

  // Wire cart toggle buttons
  if (cartToggleBtn) cartToggleBtn.addEventListener('click', window.openCart);
  if (floatingCartBtn) floatingCartBtn.addEventListener('click', window.openCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', window.closeCart);
  if (cartDrawerOverlay) cartDrawerOverlay.addEventListener('click', window.closeCart);

  const heroOrderBtn = document.getElementById('orderOnlineHeroBtn');
  if (heroOrderBtn) heroOrderBtn.addEventListener('click', () => {
    scrollToMenu();
  });

  const navOrderBtn = document.getElementById('navOrderBtn');
  if (navOrderBtn) navOrderBtn.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToMenu();
  });

  /* Search & Category Filter Listeners */
  if (menuSearchInput) {
    menuSearchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });
  }

  if (categoryPillsContainer) {
    categoryPillsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.category-pill-btn');
      if (!btn) return;
      categoryPillsContainer.querySelectorAll('.category-pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      searchQuery = '';
      if (menuSearchInput) menuSearchInput.value = '';
      renderMenu();
    });
  }

  dietaryFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      dietaryFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeDiet = btn.dataset.diet;
      renderMenu();
    });
  });

  /* Order Type Switching (Takeaway vs Delivery Tabs) */
  orderTypeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      orderTypeButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      orderType = btn.dataset.orderType;
      if (orderType === 'delivery') {
        if (deliveryAddressGroup) deliveryAddressGroup.style.display = 'block';
        if (deliveryDistanceGroup) deliveryDistanceGroup.style.display = 'block';
      } else {
        if (deliveryAddressGroup) deliveryAddressGroup.style.display = 'none';
        if (deliveryDistanceGroup) deliveryDistanceGroup.style.display = 'none';
      }
      updateCartDrawer();
    });
  });

  /* Distance validation (Strict 20 KM Max Radius) */
  if (deliveryDistanceInput) {
    deliveryDistanceInput.addEventListener('input', (e) => {
      const dist = parseFloat(e.target.value) || 0;
      deliveryDistanceKm = dist;

      if (dist > maxDeliveryRadiusKm) {
        if (distanceStatusMsg) {
          distanceStatusMsg.style.display = 'block';
          distanceStatusMsg.className = 'distance-status invalid';
          distanceStatusMsg.style.color = '#E51837';
          distanceStatusMsg.innerText = `⚠️ Address is outside our 20 KM delivery zone (${dist} km). Please select Takeaway or call 9705559201.`;
        }
        if (cartSubmitBtn) cartSubmitBtn.disabled = true;
      } else if (dist <= 0) {
        if (distanceStatusMsg) {
          distanceStatusMsg.style.display = 'block';
          distanceStatusMsg.className = 'distance-status invalid';
          distanceStatusMsg.style.color = '#E51837';
          distanceStatusMsg.innerText = 'Please enter a valid distance in km.';
        }
        if (cartSubmitBtn) cartSubmitBtn.disabled = true;
      } else {
        if (distanceStatusMsg) {
          distanceStatusMsg.style.display = 'block';
          distanceStatusMsg.className = 'distance-status valid';
          distanceStatusMsg.style.color = '#0E8A16';
          distanceStatusMsg.innerText = `✓ Valid distance (${dist} km from Mydukur RTC Stand). Delivery fee: ₹${calculateDeliveryFee()}`;
        }
        if (cartSubmitBtn && getSelectedCartItems().length > 0) cartSubmitBtn.disabled = false;
      }
      updateCartDrawer();
    });
  }

  /* ==========================================================================
     7. CHECKOUT & ORDER REVIEW MODAL
     ========================================================================== */
  if (cartSubmitBtn) {
    cartSubmitBtn.addEventListener('click', () => {
      const selectedItems = getSelectedCartItems();
      if (selectedItems.length === 0) {
        showToast('Your cart has no selected items. Please check at least 1 item to order!');
        return;
      }

      const name = custNameInput ? custNameInput.value.trim() : '';
      const phone = custPhoneInput ? custPhoneInput.value.trim() : '';
      const address = custAddressInput ? custAddressInput.value.trim() : '';

      if (!name) {
        showToast('Please enter your full name.');
        if (custNameInput) custNameInput.focus();
        return;
      }
      if (!phone || phone.length < 10) {
        showToast('Please enter a valid 10-digit mobile number.');
        if (custPhoneInput) custPhoneInput.focus();
        return;
      }

      if (orderType === 'delivery') {
        if (!address) {
          showToast('Please provide your complete delivery address.');
          if (custAddressInput) custAddressInput.focus();
          return;
        }
        if (deliveryDistanceKm > maxDeliveryRadiusKm) {
          showToast('Sorry! We cannot deliver beyond 20 KM from Mydukur RTC Stand.');
          return;
        }
      }

      // Populate review modal
      const subtotal = calculateSubtotal();
      const fee = calculateDeliveryFee();
      const total = subtotal + fee;

      const itemsHtml = selectedItems.map(item => `
        <div style="display: flex; justify-content: space-between; font-size: 0.92rem; padding: 6px 0; border-bottom: 1px dotted #E2E8F0;">
          <span>${item.qty}x ${escapeHtml(item.name)}</span>
          <span style="font-weight: 700;">₹${item.price * item.qty}</span>
        </div>
      `).join('');

      const payMode = document.querySelector('input[name="paymentMethod"]:checked');
      const paymentMethod = payMode ? payMode.value : 'COD';

      reviewDetailsBox.innerHTML = `
        <div style="background: #F8F9FA; padding: 14px; border-radius: 8px; margin-bottom: 16px;">
          <h4 style="font-family: var(--font-kfc); margin-bottom: 8px; color: var(--primary-red);">ORDER BILL BREAKDOWN (${selectedItems.length} Selected Items)</h4>
          ${itemsHtml}
          <div style="display: flex; justify-content: space-between; font-weight: 700; margin-top: 10px; font-size: 0.95rem;">
            <span>Items Subtotal:</span>
            <span>₹${subtotal}</span>
          </div>
          ${orderType === 'delivery' ? `
            <div style="display: flex; justify-content: space-between; font-size: 0.9rem; color: #4A5568; margin-top: 4px;">
              <span>Delivery Fee (${deliveryDistanceKm} km from RTC Bus Stand):</span>
              <span>₹${fee}</span>
            </div>
          ` : `
            <div style="display: flex; justify-content: space-between; font-size: 0.9rem; color: #0E8A16; font-weight: 600; margin-top: 4px;">
              <span>Takeaway / Counter Pickup:</span>
              <span>₹0</span>
            </div>
          `}
          <div style="display: flex; justify-content: space-between; font-size: 1.2rem; font-weight: 900; color: var(--primary-red); margin-top: 10px; border-top: 2px solid var(--border-medium); padding-top: 8px;">
            <span>TOTAL AMOUNT PAYABLE:</span>
            <span>₹${total}</span>
          </div>
        </div>

        <div style="font-size: 0.88rem; line-height: 1.5; color: #4A5568; margin-bottom: 16px;">
          <div><strong>Customer Name:</strong> ${escapeHtml(name)} (${escapeHtml(phone)})</div>
          <div><strong>Fulfillment:</strong> ${orderType.toUpperCase()}</div>
          ${orderType === 'delivery' ? `<div><strong>Delivery Address:</strong> ${escapeHtml(address)} (~${deliveryDistanceKm} km)</div>` : ''}
          ${custNotesInput && custNotesInput.value.trim() ? `<div><strong>Instructions:</strong> ${escapeHtml(custNotesInput.value.trim())}</div>` : ''}
          <div style="margin-top: 6px; font-size: 0.84rem; color: #2D3748; font-weight: 600;">
            💳 Payment Mode: ${paymentMethod === 'UPI' ? 'UPI / Google Pay (Scan & Pay on handover)' : 'Cash on Delivery / Pickup'}
          </div>
        </div>
      `;

      if (reviewModal) reviewModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  window.closeReviewModal = function() {
    if (reviewModal) {
      reviewModal.classList.remove('active');
      reviewModal.classList.remove('open');
    }
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  };

  if (reviewModalClose) {
    reviewModalClose.addEventListener('click', window.closeReviewModal);
  }

  /* WhatsApp Order Dispatch directly to Restaurant Owner (9705559201) */
  if (confirmWhatsAppBtn) {
    confirmWhatsAppBtn.addEventListener('click', () => {
      const selectedItems = getSelectedCartItems();
      if (selectedItems.length === 0) {
        showToast('Please select items to order!');
        return;
      }

      const name = custNameInput ? custNameInput.value.trim() : 'Customer';
      const phone = custPhoneInput ? custPhoneInput.value.trim() : '';
      const address = custAddressInput ? custAddressInput.value.trim() : 'Takeaway';
      const notes = custNotesInput ? custNotesInput.value.trim() : '';
      const payMode = document.querySelector('input[name="paymentMethod"]:checked');
      const paymentMethod = payMode ? payMode.value : 'COD';

      const subtotal = calculateSubtotal();
      const fee = calculateDeliveryFee();
      const total = subtotal + fee;

      let msg = `🍗 *NEW RFC RESTAURANT ONLINE ORDER* 🍗\n`;
      msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
      msg += `👤 *Customer:* ${name}\n`;
      msg += `📞 *Phone:* ${phone}\n`;
      msg += `🛵 *Order Type:* ${orderType.toUpperCase()}\n`;
      if (orderType === 'delivery') {
        msg += `📍 *Delivery Address:* ${address}\n`;
        msg += `📏 *Distance:* ~${deliveryDistanceKm} KM from Mydukur RTC Stand\n`;
      }
      if (notes) msg += `📝 *Kitchen Instructions:* ${notes}\n`;

      msg += `\n🛒 *ORDERED ITEMS (${selectedItems.length}):*\n`;
      selectedItems.forEach((item, i) => {
        msg += `${i + 1}. ${item.name} x ${item.qty} = ₹${item.price * item.qty}\n`;
      });

      msg += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
      msg += `💵 *Items Subtotal:* ₹${subtotal}\n`;
      if (orderType === 'delivery') msg += `🛵 *Delivery Charge:* ₹${fee}\n`;
      msg += `💰 *TOTAL BILL PAYABLE:* ₹${total}\n`;
      msg += `💳 *Payment Method:* ${paymentMethod === 'UPI' ? 'UPI / Google Pay' : 'Cash on Delivery'}\n`;
      msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
      msg += `📍 *RFC Restaurant (Rehaman Fried Chicken), Mydukur*\n`;
      msg += `Please accept and confirm my order!`;

      const encodedMsg = encodeURIComponent(msg);
      const whatsappUrl = `https://api.whatsapp.com/send?phone=919705559201&text=${encodedMsg}`;

      window.open(whatsappUrl, '_blank');

      if (reviewModal) reviewModal.classList.remove('active');
      window.closeCart();
      showOrderPlacedReceipt('WhatsApp (Direct to Owner 9705559201)');
    });
  }

  /* Direct SMS Order Dispatch to Restaurant Owner (9705559201) */
  if (confirmSmsBtn) {
    confirmSmsBtn.addEventListener('click', () => {
      const selectedItems = getSelectedCartItems();
      if (selectedItems.length === 0) {
        showToast('Please select items to order!');
        return;
      }

      const name = custNameInput ? custNameInput.value.trim() : 'Customer';
      const phone = custPhoneInput ? custPhoneInput.value.trim() : '';
      const address = custAddressInput ? custAddressInput.value.trim() : 'Takeaway';
      const notes = custNotesInput ? custNotesInput.value.trim() : '';
      const payMode = document.querySelector('input[name="paymentMethod"]:checked');
      const paymentMethod = payMode ? payMode.value : 'COD';

      const subtotal = calculateSubtotal();
      const fee = calculateDeliveryFee();
      const total = subtotal + fee;

      let smsBody = `RFC ORDER: ${name} (${phone}), Type: ${orderType.toUpperCase()}`;
      if (orderType === 'delivery') smsBody += `, Addr: ${address} (${deliveryDistanceKm}km)`;
      if (notes) smsBody += `, Notes: ${notes}`;
      smsBody += `. Items: ` + selectedItems.map(i => `${i.qty}x ${i.name} (Rs.${i.price * i.qty})`).join(', ');
      smsBody += `. Subtotal: Rs.${subtotal}`;
      if (orderType === 'delivery') smsBody += `, Delivery: Rs.${fee}`;
      smsBody += `. Total: Rs.${total}. Pay: ${paymentMethod}.`;

      const smsUrl = `sms:9705559201?body=${encodeURIComponent(smsBody)}`;
      window.location.href = smsUrl;

      if (reviewModal) reviewModal.classList.remove('active');
      window.closeCart();
      showOrderPlacedReceipt('Direct SMS (To Owner 9705559201)');
    });
  }

  /* Direct Website Order Confirmation */
  if (confirmDirectOrderBtn) {
    confirmDirectOrderBtn.addEventListener('click', () => {
      if (reviewModal) reviewModal.classList.remove('active');
      window.closeCart();
      showOrderPlacedReceipt('Direct Website Receipt');
    });
  }

  function showOrderPlacedReceipt(orderChannel) {
    const orderNum = 'RFC-' + Math.floor(100000 + Math.random() * 900000);
    const selectedItems = getSelectedCartItems();
    const subtotal = calculateSubtotal();
    const fee = calculateDeliveryFee();
    const total = subtotal + fee;
    const name = custNameInput ? custNameInput.value.trim() : 'Valued Customer';
    const phone = custPhoneInput ? custPhoneInput.value.trim() : '';

    receiptContentBox.innerHTML = `
      <div style="text-align: center; padding: 12px 0;">
        <div style="width: 60px; height: 60px; background: #DEF7EC; color: #0E8A16; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 28px; margin-bottom: 12px;">
          ✓
        </div>
        <h3 style="font-family: var(--font-kfc); font-size: 1.6rem; color: var(--dark-charcoal); margin-bottom: 4px;">
          ORDER DISPATCHED!
        </h3>
        <p style="color: var(--text-secondary); font-size: 0.9rem;">
          Order Reference: <strong style="color: var(--primary-red);">${orderNum}</strong>
        </p>
      </div>

      <div style="background: #FFF5F6; border: 1px dashed var(--primary-red-bright); padding: 14px; border-radius: 8px; margin: 16px 0; font-size: 0.88rem; line-height: 1.6;">
        <div><strong>Submission Channel:</strong> ${escapeHtml(orderChannel)}</div>
        <div><strong>Customer:</strong> ${escapeHtml(name)} ${phone ? `(${escapeHtml(phone)})` : ''}</div>
        <div><strong>Estimated Preparation Time:</strong> 20 - 30 minutes</div>
        <div><strong>Selected Items:</strong> ${selectedItems.length} item(s)</div>
        <div style="font-size: 1.1rem; font-weight: 800; color: var(--primary-red); margin-top: 6px;">
          <strong>Total Bill Payable:</strong> ₹${total}
        </div>
      </div>

      <div style="background: #F8F9FA; border-left: 4px solid var(--primary-red); padding: 12px 14px; border-radius: 6px; font-size: 0.84rem; color: #4A5568; line-height: 1.5; margin-bottom: 20px;">
        📲 <strong>How the Restaurant Owner receives this order:</strong><br>
        1. When submitted via <strong>WhatsApp</strong>, your order message with the full items list, delivery address, and bill breakdown is transmitted instantly to the restaurant owner's verified number (<strong>9705559201</strong>).<br>
        2. When sent via <strong>SMS</strong>, your mobile sends a direct text message to <strong>9705559201</strong>.<br>
        3. Restaurant staff at Mydukur will review the bill and call you immediately to confirm food preparation!
      </div>

      <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
        <button class="btn btn-outline" onclick="window.closeReceiptAndClearCart()">
          Clear Ordered Items & Continue
        </button>
        <a href="tel:9705559201" class="btn btn-primary">
          Call Restaurant (9705559201)
        </a>
      </div>
    `;

    if (receiptModal) receiptModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  window.closeReceiptAndClearCart = function() {
    // Keep unselected items if any, remove ordered items
    cart = cart.filter(item => item.selected === false);
    saveCart();
    updateCartDrawer();
    renderMenu();
    if (receiptModal) {
      receiptModal.classList.remove('active');
      receiptModal.classList.remove('open');
    }
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  };

  if (receiptModalClose) {
    receiptModalClose.addEventListener('click', window.closeReceiptAndClearCart);
  }

  /* ==========================================================================
     8. GORGEOUS FOOD GALLERY & LIGHTBOX
     ========================================================================== */
  const galleryGrid = document.getElementById('galleryGrid');
  const galleryTabBtns = document.querySelectorAll('.gallery-tab-btn');

  function renderGallery(filter = 'all') {
    if (!galleryGrid) return;

    const filtered = galleryItems.filter(item => {
      if (filter === 'all') return true;
      if (filter === 'chicken') return item.category === 'chicken';
      if (filter === 'biryani') return item.category === 'biryani';
      if (filter === 'burgers-pizza') return item.category === 'burgers' || item.category === 'pizza';
      return true;
    });

    galleryGrid.innerHTML = filtered.map((item, index) => `
      <div class="gallery-item" onclick="window.openLightbox(${index}, '${filter}')">
        <img src="${item.src}" alt="${escapeHtml(item.title)}" loading="lazy">
        <div class="gallery-overlay">
          <div class="gallery-zoom-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              <line x1="11" y1="8" x2="11" y2="14"></line>
              <line x1="8" y1="11" x2="14" y2="11"></line>
            </svg>
          </div>
          <div class="gallery-title">${escapeHtml(item.title)}</div>
          <div class="gallery-subtitle">${escapeHtml(item.desc)}</div>
        </div>
      </div>
    `).join('');
  }

  galleryTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      galleryTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.filter);
    });
  });

  let currentGalleryFilter = 'all';

  window.openLightbox = function(index, filter = 'all') {
    currentGalleryFilter = filter;
    const currentList = galleryItems.filter(i => {
      if (filter === 'all') return true;
      if (filter === 'chicken') return i.category === 'chicken';
      if (filter === 'biryani') return i.category === 'biryani';
      if (filter === 'burgers-pizza') return i.category === 'burgers' || i.category === 'pizza';
      return true;
    });

    currentLightboxIndex = index;
    updateLightboxContent(currentList);
    if (lightboxModal) lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  function updateLightboxContent(list) {
    if (!list || list.length === 0) return;
    const item = list[currentLightboxIndex];
    if (lightboxImg) lightboxImg.src = item.src;
    if (lightboxCaption) lightboxCaption.innerHTML = `<strong>${escapeHtml(item.title)}</strong><br><span style="font-size: 0.85rem; color: #CBD5E0;">${escapeHtml(item.desc)}</span>`;
    if (lightboxCounter) lightboxCounter.innerText = `${currentLightboxIndex + 1} / ${list.length}`;
  }

  window.closeLightbox = function() {
    if (lightboxModal) {
      lightboxModal.classList.remove('active');
      lightboxModal.classList.remove('open');
    }
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  };

  function closeLightbox() {
    window.closeLightbox();
  }

  if (lightboxClose) lightboxClose.addEventListener('click', window.closeLightbox);

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
      const currentList = galleryItems.filter(i => {
        if (currentGalleryFilter === 'all') return true;
        if (currentGalleryFilter === 'chicken') return i.category === 'chicken';
        if (currentGalleryFilter === 'biryani') return i.category === 'biryani';
        if (currentGalleryFilter === 'burgers-pizza') return i.category === 'burgers' || i.category === 'pizza';
        return true;
      });
      currentLightboxIndex = (currentLightboxIndex - 1 + currentList.length) % currentList.length;
      updateLightboxContent(currentList);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
      const currentList = galleryItems.filter(i => {
        if (currentGalleryFilter === 'all') return true;
        if (currentGalleryFilter === 'chicken') return i.category === 'chicken';
        if (currentGalleryFilter === 'biryani') return i.category === 'biryani';
        if (currentGalleryFilter === 'burgers-pizza') return i.category === 'burgers' || i.category === 'pizza';
        return true;
      });
      currentLightboxIndex = (currentLightboxIndex + 1) % currentList.length;
      updateLightboxContent(currentList);
    });
  }

  // Keyboard navigation for Lightbox and Modals
  document.addEventListener('keydown', (e) => {
    if (lightboxModal && lightboxModal.classList.contains('active')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft' && lightboxPrev) lightboxPrev.click();
      if (e.key === 'ArrowRight' && lightboxNext) lightboxNext.click();
    }
    if (e.key === 'Escape') {
      if (cartDrawer && (cartDrawer.classList.contains('open') || cartDrawer.classList.contains('active'))) window.closeCart();
      if (reviewModal && reviewModal.classList.contains('active')) reviewModal.classList.remove('active');
      if (receiptModal && receiptModal.classList.contains('active')) window.closeReceiptAndClearCart();
    }
  });

  /* ==========================================================================
     9. NAVBAR SCROLL EFFECT & MOBILE MENU
     ========================================================================== */
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      if (mainHeader) mainHeader.classList.add('scrolled');
    } else {
      if (mainHeader) mainHeader.classList.remove('scrolled');
    }

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 120;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        document.querySelectorAll('.nav-link').forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener('click', () => {
      hamburgerBtn.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  /* ==========================================================================
     10. CONTACT FORM SUBMISSION
     ========================================================================== */
  const contactForm = document.getElementById('contactInquiryForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Thank you! Your message has been noted. We will call you back promptly.');
      contactForm.reset();
    });
  }

  /* ==========================================================================
     11. TOAST NOTIFICATIONS
     ========================================================================== */
  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.innerHTML = `
      <span>${escapeHtml(message)}</span>
      <button onclick="this.parentElement.remove()" style="background:none; border:none; color:#FFFFFF; margin-left:12px; cursor:pointer;">✕</button>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'toastSlideOut 0.3s forwards';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // Universal smooth scrolling handler for internal anchor links (#menu, #about, #gallery, #location, #contact, etc.)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const hash = this.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';

        if (hamburgerBtn && navLinks) {
          hamburgerBtn.classList.remove('active');
          navLinks.classList.remove('active');
          navLinks.classList.remove('open');
        }

        target.scrollIntoView({ behavior: 'smooth', block: 'start' });

        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
      }
    });
  });

  // Ensure scroll is completely unlocked on load
  document.body.style.overflow = '';
  document.documentElement.style.overflow = '';

  // Initial render
  renderMenu();
  renderGallery();
  updateCartDrawer();
});
