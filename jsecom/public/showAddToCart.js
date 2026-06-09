import products from "./api/products.json";
import { getCartProductsFromLS } from "./getCartProducts";

let cartProducts = getCartProductsFromLS();

let filterProducts = products.filter((currProd) => {
  return cartProducts.some((curElem) => curElem.id === currProd.id);
});

console.log(filterProducts);

const showCartProduct = () => {
  filterProducts.forEach((currProd) => {
    const { category, id, image, name, stock, price } = currProd;

    let productClone = document.importNode(templateContainer.content, true);

    productClone.querySelector(".category").textContent = category;

    createElement.appendChild(productClone);
  });
};
