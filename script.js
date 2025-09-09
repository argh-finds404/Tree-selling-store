let cachedPlants = [];
let cart = [];
let total = 0;

const loadTreeContainer = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => {
      displayTreeContainer(data.categories);
      loadTreeCards(0);

      const allBtn = document.getElementById("catagory-btn-0");
      if (allBtn) {
        allBtn.classList.add("bg-[#15803D]", "text-white");
        allBtn.classList.remove("text-[#1F2937]");
      }
    });
};

const manageSpinner = (status) => {
  if (status === true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("cards-container").classList.add("hidden");
  } else {
    document.getElementById("cards-container").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
};

const loadTreeCards = (id) => {
  manageSpinner(true);
  let apiUrl;
  id = Number(id);
  if (id === 0) {
    apiUrl = "https://openapi.programming-hero.com/api/plants";
  } else {
    apiUrl = `https://openapi.programming-hero.com/api/category/${id}`;
  }

  fetch(apiUrl)
    .then((res) => res.json())
    .then((data) => {
      document
        .querySelectorAll("#tree-category-container button")
        .forEach((btn) => {
          btn.classList.remove("bg-[#15803D]", "text-white");
          btn.classList.add("text-[#1F2937]");
        });

      // Add active class to clicked button
      const clickBtn = document.getElementById(`catagory-btn-${id}`);
      clickBtn.classList.add("bg-[#15803D]", "text-white");
      clickBtn.classList.remove("text-[#1F2937]");

      displayTreeCards(data.plants);
    });
};

const openPlantModal = (plantId) => {
  // Find the plant object from the currently displayed plants
  const plant = cachedPlants.find((p) => p.id === plantId);
  if (!plant) return;

  document.getElementById("modal-plant-name").textContent = plant.name;
  document.getElementById("modal-plant-image").src = plant.image;
  document.getElementById("modal-plant-category").textContent = plant.category;
  document.getElementById("modal-plant-price").textContent = plant.price;
  document.getElementById("modal-plant-description").textContent =
    plant.description;

  const modal = document.getElementById("plant_modal");
  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    alert("browser does not support <dialog>.");
  }
};

const updateCartUI = () => {
  // check if cart container exists, if not create it
  let cartSection = document.getElementById("cart-items");
  if (!cartSection) {
    cartSection = document.createElement("div");
    cartSection.id = "cart-items";
    cartSection.className = "p-3 overflow-auto space-y-3";
    document.getElementById("cart-section").appendChild(cartSection);
  }
  cartSection.innerHTML = "";

  cart.forEach((item) => {
    const cartItem = document.createElement("div");
    cartItem.innerHTML = `
      <div class="card w-76 bg-base-100 card-xs shadow-sm">
        <div class="card-body bg-[#F0FDF4] flex flex-row justify-between items-center">
          <div class="pl-3">
            <p class="text-[#1F2937] text-lg font-semibold">${item.name}</p>
            <p class="text-sm">৳<span>${item.price}</span> ✕ ${item.qty}</p>
          </div>
          <div class="pr-3">
            <i class="fa-solid fa-xmark cursor-pointer" onclick="removeFromCart(${item.id})"></i>
          </div>
        </div>
      </div>
    `;
    cartSection.append(cartItem);
  });

  const totalDiv = document.createElement("div");
  totalDiv.classList.add("p-3", "font-bold", "text-right");
  totalDiv.innerHTML = `Total: ৳${total}`;
  cartSection.append(totalDiv);
};

const addToCart = (plantId) => {
  const plant = cachedPlants.find((p) => p.id === plantId);
  if (!plant) return;

  const existing = cart.find((item) => item.id === plantId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...plant, qty: 1 });
  }

  total += plant.price;
  updateCartUI();
};

const removeFromCart = (plantId) => {
  const itemIndex = cart.findIndex((item) => item.id === plantId);
  if (itemIndex > -1) {
    total -= cart[itemIndex].price * cart[itemIndex].qty;
    cart.splice(itemIndex, 1);
    updateCartUI();
  }
};

const displayTreeCards = (allPlants) => {
  cachedPlants = allPlants;
  const cardContainer = document.getElementById("cards-container");
  cardContainer.innerHTML = "";

  allPlants.forEach((plant) => {
    // console.log(plant);

    const card = document.createElement("div");
    card.innerHTML = `
      <div class="card bg-base-100 w-full sm:w-80 shadow-sm">
  <figure class="px-4 pt-4 pb-3">
    <img
      src="${plant.image}"
      class="rounded-xl w-full h-56 object-cover" />
  </figure>
  <div class="card-body px-4 py-4 items-start text-left">
   <button onclick="openPlantModal(${plant.id})" class="btn-ghost self-start font-lg font-semibold text-[#1F2937]">${plant.name}</button>
    <p class="text-sm text-[#1F293780] text-left overflow-hidden h-16">${plant.description}</p>
    <div class="flex w-full justify-between items-center mt-2"> 
       <button class="btn btn-sm btn-soft btn-success bg-[#DCFCE7] text-[#15803D] rounded-full border-black font-semibold text-sm px-5 py-1">${plant.category}</button>
      <span class="font-bold">৳<span>${plant.price}</span></span>
    </div>
    <div class="card-actions w-full">
    <button onclick="addToCart(${plant.id})" class="btn rounded-full  w-full px-5 py-3 font-xl justify-center text-center bg-[#15803D] text-white">Add to Cart</button>
    </div>
  </div>
</div>
    `;
    cardContainer.append(card);
  });
  manageSpinner(false);
};

const displayTreeContainer = (allCatagories) => {
  // get the container & empty it
  const treeContainer = document.getElementById("tree-category-container");
  treeContainer.innerHTML = "";

  // create all trees btn
  const allBtnDiv = document.createElement("div");
  allBtnDiv.innerHTML = `
    <button id="catagory-btn-${0}" onclick="loadTreeCards(0)" 
      class="btn btn-ghost w-50 font-xl justify-start pl-2 
             hover:bg-[#15803D] hover:text-white text-[#1F2937]">
      All Trees
    </button>
  `;
  treeContainer.append(allBtnDiv);

  // get into every catagory
  for (let catagory of allCatagories) {
    // create element
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
      <button id="catagory-btn-${catagory.id}" onclick="loadTreeCards(${catagory.id})" class="btn btn-ghost w-50 font-xl justify-start pl-2 hover:bg-[#15803D] hover:text-white text-[#1F2937]">${catagory.category_name}</button>
    `;
    // append it
    treeContainer.append(btnDiv);
  }
};

loadTreeContainer();
