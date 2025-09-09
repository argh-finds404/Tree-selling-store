
let cachedPlants = [];

const loadTreeContainer = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => displayTreeContainer(data.categories));
};

const loadTreeCards=(id)=>{
   let apiUrl;
    id = Number(id);
  if(id === 0){
    apiUrl='https://openapi.programming-hero.com/api/plants';
  }
  else{
    apiUrl=`https://openapi.programming-hero.com/api/category/${id}`;
  }

  fetch(apiUrl).then(res=>res.json()).then(data=> {
  document.querySelectorAll('#tree-category-container button').forEach(btn => {
        btn.classList.remove('bg-[#15803D]', 'text-white');
        btn.classList.add('text-[#1F2937]');
      });

      // Add active class to clicked button
      const clickBtn = document.getElementById(`catagory-btn-${id}`);
      clickBtn.classList.add('bg-[#15803D]', 'text-white');
      clickBtn.classList.remove('text-[#1F2937]');

     displayTreeCards(data.plants);
  });
};


// {
// id: 1
// image: "https://i.ibb.co.com/cSQdg7tf/mango-min.jpg"
// name: "Mango Tree"
// description: "A fast-growing tropical tree that produces delicious, juicy mangoes during summer. Its dense green canopy offers shade, while its sweet fruits are rich in vitamins and minerals."
// category: "Fruit Tree"
// price: 500
// }


const openPlantModal = (plantId) => {
  // Find the plant object from the currently displayed plants
  const plant = cachedPlants.find(p => p.id === plantId);
  if (!plant) return;

  // Populate modal content
  document.getElementById('modal-plant-name').textContent = plant.name;
  document.getElementById('modal-plant-image').src = plant.image;
  document.getElementById('modal-plant-category').textContent = plant.category;
  document.getElementById('modal-plant-price').textContent = plant.price;
  document.getElementById('modal-plant-description').textContent = plant.description;

  // Show modal
  const modal = document.getElementById('plant_modal');
  if (typeof modal.showModal === "function") {
    modal.showModal(); // Native dialog method
  } else {
    alert("Your browser does not support <dialog>.");
  }
};




const displayTreeCards=(allPlants)=>{
  cachedPlants = allPlants;
  const cardContainer=document.getElementById("cards-container");
  cardContainer.innerHTML="";

  allPlants.forEach(plant => {
    // console.log(plant);

    const card=document.createElement("div");
    card.innerHTML=`
      <div class="card bg-base-100 w-96 shadow-sm">
  <figure class="px-4 pt-4 pb-3">
    <img
      src="${plant.image}"
      class="rounded-xl w-full h-68 object-cover" />
  </figure>
  <div class="card-body px-4 py-4 items-start text-left">
   <button onclick="openPlantModal(${plant.id})" class="btn-ghost self-start font-lg font-semibold text-[#1F2937]">${plant.name}</button>
    <p class="text-sm text-[#1F293780] text-left overflow-hidden h-16">${plant.description}</p>
    <div class="flex w-full justify-between items-center mt-2"> 
       <button class="btn btn-sm btn-soft btn-success bg-[#DCFCE7] text-[#15803D] rounded-full border-black font-semibold text-sm px-5 py-1">${plant.category}</button>
      <span class="font-bold">৳<span>${plant.price}</span></span>
    </div>
    <div class="card-actions w-full">
     <button class="btn rounded-full  w-full px-5 py-5 font-xl justify-center text-center bg-[#15803D] text-white ">Add to Cart</button>
    </div>
  </div>
</div>
    `;
    cardContainer.append(card);
  });
}



const displayTreeContainer = (allCatagories) => {
  // get the container & empty it
  const treeContainer = document.getElementById("tree-category-container");
  treeContainer.innerHTML = "";

  // create all trees btn manually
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
