import "./style.css";

const component = () => {
  const element = document.body;

  // --- Header Component ---
  const header = document.createElement("header");
  header.innerHTML = `
    <h1>GOOD STEAK</h1>
    <nav>
      <button id="home-btn">Home</button>
      <button id="menu-btn">Menu</button>
    </nav>
  `;
  element.appendChild(header);

  // --- Main Content Area ---
  const main = document.createElement("main");
  main.id = "main-display";
  element.appendChild(main);

  // --- Tab Functions ---
  const loadHome = () => {
    main.innerHTML = `
      <div class="tab-content">
        <h2>Fine Dining Reimagined</h2>
        <p>Welcome to Good Steak, where we blend traditional techniques with seasonal ingredients to create a symphony of flavors.</p>
        <p><i>"The best steak I've had in a decade." - The Foodie Times</i></p>
      </div>
    `;
  };

  const loadMenu = () => {
    main.innerHTML = `
      <div class="tab-content">
        <h2>Our Seasonal Menu</h2>
        <div class="menu-grid">
          <div class="menu-item"><span>Truffle Risotto</span> <span>$28</span></div>
          <div class="menu-item"><span>Wagyu Ribeye</span> <span>$55</span></div>
          <div class="menu-item"><span>Sea Bass Confit</span> <span>$34</span></div>
          <div class="menu-item"><span>Glazed Carrots</span> <span>$12</span></div>
        </div>
      </div>
    `;
  };

  // --- Event Listeners ---
  document.getElementById("home-btn").addEventListener("click", loadHome);
  document.getElementById("menu-btn").addEventListener("click", loadMenu);

  // Initial Load
  loadHome();

  return element;
};

component();
