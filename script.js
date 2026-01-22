let data = [
  {
    image: {
      thumbnail: "./assets/images/image-waffle-thumbnail.jpg",
      mobile: "./assets/images/image-waffle-mobile.jpg",
      tablet: "./assets/images/image-waffle-tablet.jpg",
      desktop: "./assets/images/image-waffle-desktop.jpg",
    },
    name: "Waffle with Berries",
    category: "Waffle",
    price: 6.5,
  },
  {
    image: {
      thumbnail: "./assets/images/image-creme-brulee-thumbnail.jpg",
      mobile: "./assets/images/image-creme-brulee-mobile.jpg",
      tablet: "./assets/images/image-creme-brulee-tablet.jpg",
      desktop: "./assets/images/image-creme-brulee-desktop.jpg",
    },
    name: "Vanilla Bean Crème Brûlée",
    category: "Crème Brûlée",
    price: 7.0,
  },
  {
    image: {
      thumbnail: "./assets/images/image-macaron-thumbnail.jpg",
      mobile: "./assets/images/image-macaron-mobile.jpg",
      tablet: "./assets/images/image-macaron-tablet.jpg",
      desktop: "./assets/images/image-macaron-desktop.jpg",
    },
    name: "Macaron Mix of Five",
    category: "Macaron",
    price: 8.0,
  },
  {
    image: {
      thumbnail: "./assets/images/image-tiramisu-thumbnail.jpg",
      mobile: "./assets/images/image-tiramisu-mobile.jpg",
      tablet: "./assets/images/image-tiramisu-tablet.jpg",
      desktop: "./assets/images/image-tiramisu-desktop.jpg",
    },
    name: "Classic Tiramisu",
    category: "Tiramisu",
    price: 5.5,
  },
  {
    image: {
      thumbnail: "./assets/images/image-baklava-thumbnail.jpg",
      mobile: "./assets/images/image-baklava-mobile.jpg",
      tablet: "./assets/images/image-baklava-tablet.jpg",
      desktop: "./assets/images/image-baklava-desktop.jpg",
    },
    name: "Pistachio Baklava",
    category: "Baklava",
    price: 4.0,
  },
  {
    image: {
      thumbnail: "./assets/images/image-meringue-thumbnail.jpg",
      mobile: "./assets/images/image-meringue-mobile.jpg",
      tablet: "./assets/images/image-meringue-tablet.jpg",
      desktop: "./assets/images/image-meringue-desktop.jpg",
    },
    name: "Lemon Meringue Pie",
    category: "Pie",
    price: 5.0,
  },
  {
    image: {
      thumbnail: "./assets/images/image-cake-thumbnail.jpg",
      mobile: "./assets/images/image-cake-mobile.jpg",
      tablet: "./assets/images/image-cake-tablet.jpg",
      desktop: "./assets/images/image-cake-desktop.jpg",
    },
    name: "Red Velvet Cake",
    category: "Cake",
    price: 4.5,
  },
  {
    image: {
      thumbnail: "./assets/images/image-brownie-thumbnail.jpg",
      mobile: "./assets/images/image-brownie-mobile.jpg",
      tablet: "./assets/images/image-brownie-tablet.jpg",
      desktop: "./assets/images/image-brownie-desktop.jpg",
    },
    name: "Salted Caramel Brownie",
    category: "Brownie",
    price: 4.5,
  },
  {
    image: {
      thumbnail: "./assets/images/image-panna-cotta-thumbnail.jpg",
      mobile: "./assets/images/image-panna-cotta-mobile.jpg",
      tablet: "./assets/images/image-panna-cotta-tablet.jpg",
      desktop: "./assets/images/image-panna-cotta-desktop.jpg",
    },
    name: "Vanilla Panna Cotta",
    category: "Panna Cotta",
    price: 6.5,
  },
];
let selectedProducts = []; // შევქმენით ცარიელი მასივი სადაც მოთავსდება შერჩეული პროდუქტები
const cardsDiv = document.querySelector(".cards"); // შევქმენით ცვლადი რომელის  ამოოიღებს html კოდიდან ამ კლასისი დივს
const basketDiv = document.querySelector(".cart_items");
let totalPrice = document.querySelector(".total_price");
let yourCart = document.querySelector(".total_quantity");
let firstCart = document.querySelector(".firstCart");
let order = document.querySelector(".cartHidden");

function calculateQvantity() {
  let totalQuantity = selectedProducts.reduce((acc, item) => {
    return (acc = acc + item.quantity);
  }, 0);
  yourCart.textContent = `Your Cart (${totalQuantity})`;
}

function calculateFinalPrice() {
  let total = selectedProducts.reduce((acc, item) => {
    return (acc = acc + item.price * item.quantity);
  }, 0);
  totalPrice.innerHTML = ` $${total.toFixed(2)}`;
}

function renderBasket(product) {
  let basketString = ``;
  selectedProducts.forEach((item) => {
    let selectedProdTemplate = `

    <div class="selected_product">
            <h3 class="selectName">${item.name}</h3>
            <span class="selectQuantity"> ${item.quantity}x</span>
            <span class="selectPrice"> @ $${item.price.toFixed(2)}</span>
            <span class="selectTotal">$${(item.quantity * item.price).toFixed(
              2
            )}</span>

          </div>
  
  `;

    basketString = basketString + selectedProdTemplate;
  });

  basketDiv.innerHTML = basketString;
  calculateFinalPrice();
  calculateQvantity();
}

let finalString = ``; //შევქმენით ცარიელი ცვლადი სადაც ჩავარდება ციკლით გადავლილი და მნიშვნელობა შეცვლილი ელემენტები
for (let item of data) {
  //ამ ციკლის მეშვეობით დივში ვცლით არსებულ მნიშვნელობებს მოცემული მასივიდან არსებული მონაცემებით
  const cardElement = ` 
 <div class="card">
            <img src=${item.image.desktop} alt=${item.name}>
            <button class="addToCard"><img src="./assets/images/icon-add-to-cart.svg" alt="">Add to Cart</button>
             <button class="quantity_button hidden">
      <img class="decrement" src="./assets/images/icon-decrement-quantity.svg" alt="">
      <span class="quantity">1</span>
      <img class="increment" src="./assets/images/icon-increment-quantity.svg" alt="">
    </button>
            <div class="info">
              <p>${item.category}</p>
              <h3>${item.name}</h3>
              <h4>$${item.price.toFixed(2)}</h4>
            </div>
          </div>
          `;
  finalString = finalString + cardElement; // უკვე შეცლილი მონაცემები რომელიც ჩავარდება ცარიელ ცლადში
}
cardsDiv.innerHTML = finalString; //შეცვლილი მონაცემები გამოჩნდება ჰტმლ სი

const addToCardButtons = document.querySelectorAll(".addToCard"); // შევქმენით ცლადი ყველა ღილაკისთვის

for (let item of addToCardButtons) {
  // ღილაკზე ხელის დაჭერისას ვაქრობთ ღილაკ კარტ და ვაჩენთ ღილაკს კვანტიტი
  item.addEventListener("click", () => {
    item.classList.add("hidden");
    item.nextElementSibling.classList.remove("hidden");

    let parentCard = item.parentElement; //ღილაკზე დაჭერისას ამ კონკრეტული item-ის მშობელი ანუ  div-ისთვის ვქმით ცვადს
    let prodactName = parentCard.querySelector("h3").textContent;
    let prodactPrice = +parentCard //გარდავქმნით ნამბერად
      .querySelector("h4")
      .textContent.replace("$", ""); //ფასს მოყვება დოლარის ნიშანი ვცვლით ცარიელით
    let prodactQuantity = 1;

    let newObject = {
      name: prodactName,
      price: prodactPrice,
      quantity: prodactQuantity,
    };

    selectedProducts.push(newObject); //ეველა ახალი მონაცემის დამატება ცარიელ მასივში ზემოთ შექმნილ selectedProducts
    renderBasket();
    console.log(selectedProducts);
    firstCart.classList.add("hidden");
    order.classList.remove("hidden");

    // console.log(parentCard);
    // console.log(prodactName);
    // console.log(prodactPrice);
    // console.log(newObject);
  });
}
const quantity_buttons = document.querySelectorAll(".quantity_button"); //ვქმნით ცვლადს ვიჭერთ ღილაკს კვანტიტი და გადავუვლით ამოვიღებთ მომატება, მოკლების და რაოდენობის ღილაკს
for (let item of quantity_buttons) {
  const decrementButton = item.querySelector(".decrement");
  const incrementButton = item.querySelector(".increment");
  const quantitySpan = item.querySelector(".quantity");

  let quantity = 1; // ცლადი რომელიც  საწყის რაოდენობას აძლევს 1
  let parentCard = item.parentElement;
  let prodactName = parentCard.querySelector("h3").textContent; //item -ის მშობლიდან ანუ დივიდან კონკრეტულ ელემენტს

  incrementButton.addEventListener("click", () => {
    //მომატების ღილაკზე დაჭერისას გვიმატებს 1-ით
    quantity++;
    quantitySpan.textContent = quantity; //სპანში  გამოაქვს შეცვლილი გაზრდილი რაოდენობა

    selectedProducts.map((item) => {
      //მასივში არსებულ ყველა ელემენტს გადაუვლის სადაც არჩეული პროდუქტის სახელი დაემთხვევა არსებულ სახელის მიუმატებს რაოდენობას 1
      item.name === prodactName && item.quantity++;
      if (item.quantity === 10) {
        incrementButton.classList.add("hidden");
      }
      // console.log(item);
    });
    renderBasket();

    // console.log(parentCard);
    // console.log(prodactName);
    console.log(selectedProducts);
  });
  decrementButton.addEventListener("click", () => {
    //რაოდენობის დაკლების ღილაკზე დაჭერისას აკლებს 1-ით
    if (quantity === 1) {
      item.classList.add("hidden"); //თუ რაოდენობა უკვე 1-ის ტოლი და რაოდენობას აკლედ ქრება ღილაკი ანუ თუ სახელი აღარ ემთხვევა არჩეულ სახელს ქრება ღილაკი
      item.previousElementSibling.classList.remove("hidden");
      selectedProducts = selectedProducts.filter((item) => {
        return item.name !== prodactName;
      });

      console.log(selectedProducts);
      renderBasket();
      return;
    }
    selectedProducts.map((item) => {
      // თყ ღილაკზე + დაჭერისას სახელი ემთხვევა არჩეულ სახელს გასრდის რაოდენობას 1-ით
      item.name === prodactName && item.quantity--;
      if (item.quantity < 10) {
        incrementButton.classList.remove("hidden");
      }
      console.log(item);
    });
    renderBasket();
    console.log(selectedProducts);

    quantity--; //რაოდენობის მიკლება და სპანში გამოტანა
    quantitySpan.textContent = quantity;
  });
}
