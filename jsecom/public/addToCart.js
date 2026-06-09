import { current } from "@reduxjs/toolkit";

export const addToCart = (event, id, stock) => {
  const currentProdElem = document.querySelector(`card${id}`);
  console.log(currentProdElem);
  let quantity = currentProdElem.querySelector(".productQuantity").innerText;
  let price = currentProdElem.querySelector(".productPrice").innerText;
  price = price.replace("₹", "");
  price = price * quantity;
  quantity = Number(quantity);

  addLocalStorageProduct.push({ id, quantity, price });
  localStorage.setItem("cartProductLS", JSON.stringify(arrLocalStorageProduct));
};
