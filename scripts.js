// SOLE ARCHIVE — scripts.js
// Snap Engineering Academy 2026
//
// Data: an array of sneaker objects. Each one has:
//   name, brand, silhouette, colorway, year,
//   retailPrice, description, image
//
// Features:
//   1. Real-time search (name, brand, colorway)
//   2. Brand filter buttons
//   3. Sort dropdown (year, price, name)

const sneakers = [
  {
    name: "Air Jordan 1 High OG",
    brand: "Jordan",
    silhouette: "High Top",
    colorway: "Chicago",
    year: 1985,
    retailPrice: 65,
    description: "The shoe that started it all. MJ wore these during his rookie season and the NBA fined him $5,000 per game — Nike paid the fines. The Chicago colorway is the most iconic sneaker in history.",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/aa/Airjordan1985-1st.JPG"
  },
  {
    name: "Nike Air Force 1 Low",
    brand: "Nike",
    silhouette: "Low Top",
    colorway: "White/White",
    year: 1982,
    retailPrice: 89,
    description: "Designed by Bruce Kilgore, the AF1 was the first basketball shoe to use Nike Air cushioning. The all-white low became a street staple and has never left rotation since.",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/df/Nike_AF1.JPG"
  },
  {
    name: "Adidas Superstar",
    brand: "Adidas",
    silhouette: "Low Top",
    colorway: "White/Black",
    year: 1969,
    retailPrice: 90,
    description: "Originally a basketball shoe, Run-DMC's 'My Adidas' in 1986 transformed it into hip-hop royalty. The shell toe is one of the most recognizable design elements in sneaker history.",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/59/Adidas_Superstar_shoes_pair.jpg"
  },
  {
    name: "New Balance 550",
    brand: "New Balance",
    silhouette: "Low Top",
    colorway: "White/Green",
    year: 1989,
    retailPrice: 110,
    description: "Originally a basketball shoe that flopped on release, Aimé Leon Dore revived it in 2020 and turned it into the defining sneaker of the preppy-cool aesthetic.",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/75/New_Balance_550.jpg"
  },
  {
    name: "Converse Chuck Taylor All Star",
    brand: "Converse",
    silhouette: "High Top",
    colorway: "Black/White",
    year: 1917,
    retailPrice: 65,
    description: "The oldest sneaker on this list and still in production. Worn by basketball players, punk rockers, skaters, and artists alike — no shoe has crossed more cultural boundaries.",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Black_Converse_sneakers.JPG"
  },
  {
    name: "Nike Air Max 1",
    brand: "Nike",
    silhouette: "Low Top",
    colorway: "University Red",
    year: 1987,
    retailPrice: 130,
    description: "Tinker Hatfield was inspired by the Centre Georges Pompidou in Paris to expose the Air unit. The visible Air window changed sneaker design forever.",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/36/Nike_Air_Max_1.png"
  },
  {
    name: "Adidas Stan Smith",
    brand: "Adidas",
    silhouette: "Low Top",
    colorway: "White/Green",
    year: 1973,
    retailPrice: 100,
    description: "Named after tennis legend Stan Smith, this minimalist tennis shoe became a fashion staple decades after its on-court days. Its clean silhouette has influenced generations of designers.",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/03/Stan_Smith_white_and_green.png"
  },
  {
    name: "Nike Dunk Low",
    brand: "Nike",
    silhouette: "Low Top",
    colorway: "Kentucky",
    year: 1985,
    retailPrice: 110,
    description: "Designed for college basketball, revived by skaters in the late 90s, and turned into a hype monster by the 2020s. Few silhouettes have had three completely separate cultural moments.",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c9/Panda_Nike_Dunk.jpg"
  },
  {
    name: "Air Jordan 3",
    brand: "Jordan",
    silhouette: "Mid Top",
    colorway: "Black Cement",
    year: 1988,
    retailPrice: 100,
    description: "Tinker Hatfield's first Jordan design introduced the elephant print, the visible Air unit, and the Jumpman logo for the first time. MJ almost left Nike before seeing these.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/fe/Air_Jordan_III_%28cropped%29.jpg"
  },
  {
    name: "Nike Air Max 90",
    brand: "Nike",
    silhouette: "Low Top",
    colorway: "Infrared",
    year: 1990,
    retailPrice: 130,
    description: "The Infrared colorway became one of the most recognizable shoes in sneaker history. The waffle outsole and larger Air unit became a blueprint for athletic footwear in the 90s.",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Air_Max_90.png"
  },
  {
    name: "Vans Old Skool",
    brand: "Vans",
    silhouette: "Low Top",
    colorway: "Black/White",
    year: 1977,
    retailPrice: 75,
    description: "Featuring the iconic side stripe (the Jazz Stripe), the Old Skool was the first Vans shoe to use it. Skaters adopted it and it became synonymous with West Coast skate culture.",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Vans_Old_School.jpg"
  },
  {
    name: "New Balance 990v1",
    brand: "New Balance",
    silhouette: "Running",
    colorway: "Grey",
    year: 1982,
    retailPrice: 195,
    description: "The most expensive running shoe of its time at launch. 'Made in USA' is more than a label here — the 990 line defines serious, no-hype performance footwear with a cult following.",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/42/New_Balance_Women%27s_990_Running_Shoes.jpg"
  },
  {
    name: "Nike Air Yeezy 2",
    brand: "Nike",
    silhouette: "High Top",
    colorway: "Red October",
    year: 2014,
    retailPrice: 245,
    description: "Kanye West's second Nike collaboration and final one before moving to Adidas. Red October released with no marketing — just a tweet — and sold out in minutes. Resells hit $10,000+.",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Yeezy_Samples.jpg"
  },
  {
    name: "Adidas Yeezy Boost 350 V2",
    brand: "Adidas",
    silhouette: "Low Top",
    colorway: "Zebra",
    year: 2017,
    retailPrice: 220,
    description: "Kanye's Adidas era defined sneaker hype culture for nearly a decade. The Zebra colorway became one of the most recognizable shoes of the 2010s streetwear era.",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/49/Adidas_Yeezy_Boost_v2_%22Zebra%22.jpg"
  },
  {
    name: "Air Jordan 11 Concord",
    brand: "Jordan",
    silhouette: "High Top",
    colorway: "Concord",
    year: 1995,
    retailPrice: 125,
    description: "Michael Jordan wore these during his comeback season after the baseball hiatus. The patent leather mudguard and translucent outsole were unlike anything before. Spike Lee called them 'the most beautiful shoe ever made.'",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Air_Jordan_XI_%28cropped%29.jpg"
  },
  {
    name: "Nike SB Dunk Low",
    brand: "Nike",
    silhouette: "Low Top",
    colorway: "Medicom Toy",
    year: 2004,
    retailPrice: 65,
    description: "The SB Dunk era produced the most collectible shoes of the 2000s. Limited skate shop exclusives built a collector culture that would later explode into the mainstream streetwear market.",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Nike_SB_Dunk_High_MF_Doom.jpg"
  },
  {
    name: "Puma Suede Classic",
    brand: "Puma",
    silhouette: "Low Top",
    colorway: "Royal Blue",
    year: 1968,
    retailPrice: 80,
    description: "Tommie Smith wore gold Pumas on the podium of the 1968 Olympics as he raised his fist in a Black Power salute. Few shoes carry that kind of historical weight.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Puma_Suede.jpg"
  },
  {
    name: "Nike Air Presto",
    brand: "Nike",
    silhouette: "Low Top",
    colorway: "Black/White",
    year: 2000,
    retailPrice: 90,
    description: "Tobie Hatfield designed the Presto as a 't-shirt for your feet.' Sized like clothing (XS–XL) and built with stretchy neoprene, it was a radical departure from conventional sneaker design.",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/df/Nike_AF1.JPG"
  }
];

// tracks the current state of filters/sort
let activeBrand = "All";
let activeSort = "default";
let activeSearch = "";

// Feature 1: real-time search
// filters by name, brand, or colorway as the user types
document.getElementById("searchInput").addEventListener("input", function () {
  activeSearch = this.value.toLowerCase().trim();
  renderCatalog();
});

// Feature 2: brand filter
// uses event delegation on the button group instead of
// attaching a listener to each button individually
document.getElementById("brandFilters").addEventListener("click", function (e) {
  if (!e.target.classList.contains("filter-btn")) return;

  document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
  e.target.classList.add("active");

  activeBrand = e.target.dataset.brand;
  renderCatalog();
});

// Feature 3: sort dropdown
document.getElementById("sortSelect").addEventListener("change", function () {
  activeSort = this.value;
  renderCatalog();
});

function renderCatalog() {
  // start with the full list, then narrow it down
  let filtered = sneakers;

  if (activeBrand !== "All") {
    filtered = filtered.filter(shoe => shoe.brand === activeBrand);
  }

  if (activeSearch !== "") {
    filtered = filtered.filter(shoe =>
      shoe.name.toLowerCase().includes(activeSearch) ||
      shoe.brand.toLowerCase().includes(activeSearch) ||
      shoe.colorway.toLowerCase().includes(activeSearch)
    );
  }

  // spread into a new array so we don't mutate the original
  const sorted = [...filtered].sort((a, b) => {
    if (activeSort === "year-asc")   return a.year - b.year;
    if (activeSort === "year-desc")  return b.year - a.year;
    if (activeSort === "price-asc")  return a.retailPrice - b.retailPrice;
    if (activeSort === "price-desc") return b.retailPrice - a.retailPrice;
    if (activeSort === "name-asc")   return a.name.localeCompare(b.name);
    return 0;
  });

  // update the results count label
  const countEl = document.getElementById("resultsCount");
  if (sorted.length === sneakers.length) {
    countEl.textContent = `Showing all ${sneakers.length} sneakers`;
  } else {
    countEl.textContent = `Showing ${sorted.length} of ${sneakers.length} sneakers`;
  }

  // show the empty state if nothing matched
  document.getElementById("noResults").style.display = sorted.length === 0 ? "block" : "none";

  // build and inject the card HTML
  const catalog = document.getElementById("catalog");
  catalog.innerHTML = sorted.map((shoe, i) => `
    <div class="card" style="animation-delay: ${i * 0.05}s">
      <div class="card-image-wrap">
        <img src="${shoe.image}" alt="${shoe.name}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.style.opacity='0.2'" />
        <span class="card-brand-badge">${shoe.brand}</span>
        <span class="card-year-badge">${shoe.year}</span>
      </div>
      <div class="card-body">
        <div class="card-name">${shoe.name}</div>
        <div class="card-colorway">${shoe.colorway}</div>
        <div class="card-desc">${shoe.description}</div>
      </div>
      <div class="card-footer">
        <div class="card-price">$${shoe.retailPrice}</div>
        <div class="card-silhouette">${shoe.silhouette}</div>
      </div>
    </div>
  `).join("");
}

// render on page load
renderCatalog();
