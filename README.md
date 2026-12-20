# RFC (Rehaman Fried Chicken) - Official Restaurant Website

A complete, modern, high-performance website for **RFC (Rehaman Fried Chicken)** located Near RTC Bus Stand, **Mydukur, Kadapa District, Andhra Pradesh**.

Inspired by KFC-style fast-food presentation with bold centered typography, vibrant signature crimson red (`#C8102E`), neon stage lighting effects, official circular hen emblem, distinct high-resolution browser food photography for every item, interactive sub-category catalog browsing, multi-portion quantity selectors, a distance-validated shopping cart with 20 km delivery radius enforcement, and a full lightbox food gallery.

---

## 🌟 Key Features & Updates

1. **Category Showcase Cards & Sub-Page Browsing**:
   - The menu main view now displays **Category Group Cards** (e.g. Veg Wraps, Chicken Wraps, Veg Burgers, Chicken Burgers, Veg Biryani, Royal Chicken/Mutton Biryani, Veg Pizzas, Chicken Pizzas, Sandwiches, Fried Rice, Curries & Rotis, Ice Creams, Shakes, Soft Drinks).
   - Clicking any category card smoothly opens its **Sub-Page View** displaying all individual items of that category with their specific photos, portion sizes, prices, and Add to Cart buttons.
   - Includes an instant `[ ← Back to All Categories ]` button and breadcrumb navigation.
   - Live Search bar automatically searches across all 118 items in real time.

2. **Consolidated Multi-Portion Quantity Selectors**:
   - **Popcorn Card**: Combines Regular (₹120) and Large (₹150) into a single card with an interactive portion selector that dynamically updates the price.
   - **Crispy Strips Card**: Combines 4 Strips (₹160), 5 pc Strips (₹200), 6 Strips (₹240), 8 Strips (₹320), and 10 Strips (₹380) with a live quantity selector.
   - **Pizzas**: Interactive 4pc / 6pc portion selectors across all Veg and Chicken pizzas.

3. **Distinct Item-Specific Browser Food Photography**:
   - **Fries**: Distinct photos for Salted, Peri Peri, Cajun, and Mini Fries.
   - **Burgers**: Dedicated photos for Veg Burger, Veg Tikka Burger, Veg BBQ Burger, Paneer Burger, BBQ Paneer, Paneer Tikka, KFC Chicken Burger, BBQ Chicken Burger, Chicken Tikka Burger, and RFC Special Burger.
   - **Shawarma & Wraps**: Authentic Shawarma (`shawarma_classic.jpg`), Veg Wrap, Veg Tikka Wrap, BBQ Veg Wrap, Paneer Wrap, Paneer Tikka Wrap, BBQ Paneer Wrap, Chicken Wrap, BBQ Chicken Wrap, Egg Omlet Wrap, and RFC Special Wrap.
   - **Sandwiches**: Distinct photos for Veg Sandwiches, Paneer Sandwiches, Chicken Sandwiches, and Garlic Cheese Bread.
   - **Biryanis**: Dedicated photos for Veg Biryani, Paneer Biryani, Chicken Dum Biryani, Fry Piece Biryani (#175), Lollipop Biryani (#176), and Tender Mutton Biryani.
   - **Chinese Starters**: Chicken Lollipop (#62), Chilli Chicken, Chicken 65, Chicken Manchuria (#65), Dragon Chicken (#66), and Gobi Manchurian (#74).
   - **Pizzas**: Margherita (#78), Chicken Tikka (#85), and loaded RFC Chicken Pizza (#87).
   - **Rotis**: Authentic clay-oven tandoori rotis, butter naans, and rumali rotis (no samosa images).
   - **Ice Cream**: Butter Scotch (#106 - golden caramel), Pista Nuts (#108 - pistachio green), Black Currant (#109 - lavender with berries).
   - **Milk Shakes**: Vanilla (#111 - creamy white), Strawberry (#112 - berry pink), Butter Scotch (#113 - caramel), Double Chocolate (#115 - dark cocoa), Pista (#116), Black Currant (#117), Oreo (#118 - cookies & cream).
   - **Chilled Beverages**: Authentic bottles for Campa Cola, Thums Up, Coolberg malt, Coca-Cola, and Sprite.

4. **100% Faithful Menu Rates & 20 KM Delivery Radius**:
   - All 118 food items preserve exact menu rates (₹20 to ₹720).
   - Radius cap strictly enforced up to 20 km from Mydukur RTC Bus Stand. Takeaway has ₹0 fee.
   - One-tap WhatsApp order dispatch directly to RFC Hotline (`9705559201`).

5. **Dynamic Quantity Total Bill Calculation on Cards & Cart**:
   - As customers adjust quantity on any food card or in the cart drawer, the calculated total bill dynamically updates in real time (e.g. `Item Bill: ₹280 (2 × ₹140)`).
   - In the cart drawer, customers can check or uncheck individual items with a "Select All" toggle bar to calculate and order only specific items.

6. **Dual Ordering System: "Add to Cart" + "⚡ Direct Order"**:
   - Every food card features both **"Add to Cart"** (or quantity selector `[- qty +]` once added) and a dedicated **"⚡ Direct Order"** button.
   - Clicking "⚡ Direct Order" instantly sets up that dish with its chosen portion/quantity and opens the order checkout with direct dispatch to the owner's WhatsApp and SMS on `9705559201`.

---

## 📁 File Structure

```
ayyu rfc/
├── index.html                 # Main website with category catalog & official branding
├── style.css                  # Custom stylesheet with category cards, sub-page header & neon glows
├── script.js                  # 118 items, category group cards, quantity selectors & cart
├── README.md                  # Project documentation & instructions
└── assets/
    ├── logo/
    │   ├── rfc_kfc_wordmark_transparent.png  # User Image 1: Bold italic KFC-style RFC font
    │   ├── rfc_official_logo.svg             # User Image 2: Official circular hen logo with RFC text
    │   └── favicon.svg                       # Vector favicon
    ├── images/                               # 90+ distinct browser food photographs
    └── menu/                                 # 9 original menu photographs (price reference)
```

---

## 🚀 How to Run & Deploy

Open [index.html](file:///c:/Users/mypas/OneDrive/Desktop/ayyu%20rfc/index.html) in any web browser. Works out of the box with zero build steps or server setup.
