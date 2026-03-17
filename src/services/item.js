// casos de usos
// -> criar item com subtotal certo
async function createItem(name, price, quantiny){
    return {
        name,
        price, 
        quantiny,
        subtotal: () => price * quantiny
    }
}

export default createItem;