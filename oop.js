class Product {
    constructor(id, name, price) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
}

class ShoppingCart {
    constructor(product, qty) {
        this.product = product;
        this.qty = qty;
    }


  calcProductTotalPrice(){  
    return this.product.price * this.qty}

    }

class ShoppingCartItems {
    constructor() {
        this.items = [];
    }


    addItem(product, quantity) {
        const cartItem = new ShoppingCart(product, quantity);
        this.items.push(cartItem);
    }

    removeItem(productId) {
        return this.items = this.items.filter(item => item.product.id !== productId)
    }

    totalItems(){
        return this.items.length
    }
    
    getItems(){
        return this.items
    }

    }

    const food = new Product(1, 'leaf', 3000)
    const yam = new Product(2, 'yam', 2000)
    const soup = new Product(3, 'soup', 1500)
    const foodShoppingCart = new ShoppingCart(food, 2)
    const shoppingCartItems = new ShoppingCartItems()
    shoppingCartItems.addItem(food, 2)
    shoppingCartItems.addItem(yam, 3)
    console.log("remove item with id 2", shoppingCartItems.removeItem(2))
    console.log(shoppingCartItems.getItems())
    console.log(shoppingCartItems.totalItems())

    console.log(foodShoppingCart.calcProductTotalPrice())