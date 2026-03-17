//quais ações meu carrinho pode fazer


//casos de uso
// -> adicionar item

async function addItem(userCart, item){
    userCart.push(item);  //adiciona item no vetor
}

// -> deletar item 
async function deleteItem(userCart, name){
    const index =  userCart.findIndex((item)=> item.name === name);  //consegue achar a posição que o item se encontra

    if (index != -1 ){
        userCart.splice(index, 1); //deletar um azona aprtir do inxe encontrado
    }
}
// -> remover um item - diminiu um item
async function removerItem(userCart, index){
    //transfroma o indice visual do usuario, para o indice do backend
    const deleteIndex = index - 1;

    if(index >= 0 && index < userCart.length){
        userCart.splice(deleteIndex, 1);
    }

}
// ->calcular o total
async function calculateTotal (userCart){
    console.log("\nShopee Cart TOTAL is: ");
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log(`\n🛒 ${result}`);
}

 async function displayCart(userCart){
    console.log("\nShopee cart List:")
    userCart.forEach((item, index)=> {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantiny}x | Subtotal = ${item.subtotal()}`);
    });
 }


export {
    addItem,
    calculateTotal,
    deleteItem,
    removerItem,
    displayCart
}