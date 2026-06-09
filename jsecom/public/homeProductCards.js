import { addToCart } from "./addToCart";
import { homeQualityToogle } from "./homeQuantityToggle";

const productContainer = document.querySelector("#productContiner");
const producTemplate = document.querySelector("#productTemplate");

export const showProductContainer = (products) => {
  if (!products) {
    return false;
  }

  products.forEach((curProd) => {
    const { brand, category, description, id, image, name, price, stock } =
      curProd;

    const productClone = document.importNode(productTemplate.Content, true);

    productClone.querySelector("#cardValue").setAttribute("id", `card${id}`);

    productClone.querySelector(".category").textContent = category;
    productClone.querySelector(".productName").textContent = name;
    productClone.querySelector(".productName").src = image;
    productClone.querySelector(".productName").alt = name;
    productClone.querySelector(".productStock").textContent = stock;
    productClone.querySelector(".productDescription").textContent = description;
    productClone.querySelector(".productPrice").textContent = price;
    productClone.querySelector(".productPrice").textContent = `${price}`;
    productClone.querySelector(".productActualPrice").textContent =
      `${price * 4}`;

    productClone
      .querySelector(".stockElement")
      .addEventListener("click", (event) => {
        homeQualityToogle(event, id, stock);
      });

    productClone
      .querySelector(".add-to-cart-button")
      .addEventListener("click", (event) => {
        addtoCart(event, id, stock);
      });

    productContainer.append(productClone);
  });
};
