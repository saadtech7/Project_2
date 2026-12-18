// ---------- Menu data ----------
const menuItems = [
  { id: 1,  name: "Margherita Pizza",  category: "pizza",    price: 9.99, desc: "Classic pizza with tomato, mozzarella and basil.", img: "https://picsum.photos/seed/pizza1/400/260" },
  { id: 2,  name: "Pepperoni Pizza",   category: "pizza",    price: 11.49, desc: "Loaded with spicy pepperoni and cheese.",          img: "https://picsum.photos/seed/pizza2/400/260" },
  { id: 3,  name: "Veggie Pizza",      category: "pizza",    price: 10.49, desc: "Bell peppers, olives, mushrooms and onions.",      img: "https://picsum.photos/seed/pizza3/400/260" },
  { id: 4,  name: "Beef Burger",       category: "burgers",  price: 7.99, desc: "Grilled beef patty with cheddar and pickles.",     img: "https://picsum.photos/seed/burger1/400/260" },
  { id: 5,  name: "Chicken Burger",    category: "burgers",  price: 7.49, desc: "Crispy chicken fillet with fresh lettuce.",        img: "https://picsum.photos/seed/burger2/400/260" },
  { id: 6,  name: "Cheese Burger",     category: "burgers",  price: 8.49, desc: "Double cheese with a juicy beef patty.",           img: "https://picsum.photos/seed/burger3/400/260" },
  { id: 7,  name: "Sushi Platter",     category: "sushi",    price: 15.99, desc: "Assorted fresh rolls with wasabi and ginger.",    img: "https://picsum.photos/seed/sushi1/400/260" },
  { id: 8,  name: "California Roll",   category: "sushi",    price: 6.99, desc: "Crab stick, avocado and cucumber roll.",           img: "https://picsum.photos/seed/sushi2/400/260" },
  { id: 9,  name: "Salmon Nigiri",     category: "sushi",    price: 8.99, desc: "Fresh salmon over seasoned rice.",                 img: "https://picsum.photos/seed/sushi3/400/260" },
  { id: 10, name: "Pasta Carbonara",   category: "pasta",    price: 12.49, desc: "Creamy pasta with bacon and parmesan.",          img: "https://picsum.photos/seed/pasta1/400/260" },
  { id: 11, name: "Penne Arrabiata",   category: "pasta",    price: 10.99, desc: "Spicy tomato pasta with garlic and basil.",      img: "https://picsum.photos/seed/pasta2/400/260" },
  { id: 12, name: "Green Salad",       category: "salads",   price: 5.99, desc: "Mixed greens with olive oil dressing.",           img: "https://picsum.photos/seed/salad1/400/260" },
  { id: 13, name: "Caesar Salad",      category: "salads",   price: 6.99, desc: "Crisp romaine, croutons and caesar dressing.",     img: "https://picsum.photos/seed/salad2/400/260" },
  { id: 14, name: "Orange Juice",      category: "drinks",   price: 3.49, desc: "Freshly squeezed, no sugar added.",               img: "https://picsum.photos/seed/drink1/400/260" },
  { id: 15, name: "Iced Coffee",       category: "drinks",   price: 2.99, desc: "Chilled coffee with milk and ice.",                img: "https://picsum.photos/seed/drink2/400/260" }
];

// ---------- Elements ----------
const grid = document.getElementById("menuGrid");
const emptyMessage = document.getElementById("emptyMessage");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.getElementById("categoryButtons");

// ---------- State ----------
let activeCategory = "all";

// ---------- Build category buttons ----------
function buildCategoryButtons() {
  const categories = ["all", ...new Set(menuItems.map((item) => item.category))];

  categoryButtons.innerHTML = "";

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.textContent = category === "all" ? "All" : category;
    button.dataset.category = category;
    button.classList.toggle("active", category === activeCategory);
    button.addEventListener("click", () => {
      activeCategory = category;
      buildCategoryButtons();
      renderMenu();
    });
    categoryButtons.appendChild(button);
  });
}

// ---------- Render menu cards ----------
function renderMenu() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  const visibleItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm) ||
      item.desc.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = "";

  visibleItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}" loading="lazy" />
      <div class="card-body">
        <div class="card-top">
          <h3>${item.name}</h3>
          <span class="price">$${item.price.toFixed(2)}</span>
        </div>
        <p class="desc">${item.desc}</p>
        <span class="tag">${item.category}</span>
      </div>
    `;

    grid.appendChild(card);
  });

  emptyMessage.classList.toggle("show", visibleItems.length === 0);
}

// ---------- Events ----------
searchInput.addEventListener("input", renderMenu);

// ---------- Init ----------
buildCategoryButtons();
renderMenu();
