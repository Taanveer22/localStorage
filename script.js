console.log("connected");

const setAge = () => {
  localStorage.setItem("age", 28);
};

const setName = () => {
  localStorage.setItem("name", "tanvir");
};

// cart section
const addToCart = () => {
  const nameField = document.getElementById("name");
  const quantityField = document.getElementById("quantity");

  let name = nameField.value;
  let quantity = quantityField.value;

  nameField.value = "";
  quantityField.value = "";

  // console.log(name, quantity);
  displayProduct(name, quantity);
  saveToLocalStorage(name, quantity);
};

const displayProduct = (name, quantity) => {
  const ul = document.getElementById("container");
  const li = document.createElement("li");
  li.innerText = `${name} : ${quantity}`;
  ul.appendChild(li);
};

const getStoredShoppingCart = () => {
  let cart = {};
  let storedCard = localStorage.getItem("cart");
  if (storedCard) {
    cart = JSON.parse(storedCard);
  }
  return cart;
};

const saveToLocalStorage = (name, quantity) => {
  console.log(name, quantity);
  let cart = getStoredShoppingCart();
  cart[name] = quantity;
  // console.log(cart);
  const cartStrfd = JSON.stringify(cart);
  // console.log(cartStrfd);
  localStorage.setItem("cart", cartStrfd);
};

const showFromLocalStorage = () => {
  let savedCart = getStoredShoppingCart();
  console.log(savedCart);

  for (let name in savedCart) {
    let quantity = savedCart[name];
    console.log(name, quantity);
    displayProduct(name, quantity);
  }
};

showFromLocalStorage();
