export const getCartPorducts = () => {
  let cartProducts = localStorage.getItem("cartProductsLS");
  if (!cartProducts) {
    return [];
  }
};
