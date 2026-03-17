import createItem from "./services/item.js";
import * as cartService from "./services/cart.js";

const myCart = [];
const myWhishList = [];


console.log("Welcome to the your Shopee Cart!");

const item1 =  await createItem("hotheels ferrari", 20.99, 1)
const item2 = await createItem("hotheels lamborghini", 39.99, 3)
  

//adicionei dois items no carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

await cartService.removerItem(myCart, 1)

await cartService.displayCart(myCart);

//deletei dois items no carrinho

// await cartService.deleteItem(myCart, item2.name);
// await cartService.deleteItem(myCart, item1.name);


await cartService.calculateTotal(myCart);



