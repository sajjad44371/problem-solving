const shoppingCart = [
  {
    id: 1,
    productName: "Wireless Mouse",
    price: 1850,
    quantity: 1,
    category: "Electronics",
    inStock: true,
  },
  {
    id: 2,
    productName: "Running Shoes",
    price: 6500,
    quantity: 2,
    category: "Footwear",
    inStock: true,
  },
  {
    id: 3,
    productName: "Leather Wallet",
    price: 2600,
    quantity: 1,
    category: "Accessories",
    inStock: true,
  },
  {
    id: 4,
    productName: "Bluetooth Speaker",
    price: 4800,
    quantity: 1,
    category: "Electronics",
    inStock: false,
  },
  {
    id: 5,
    productName: "Water Bottle 1L",
    price: 1400,
    quantity: 3,
    category: "Fitness",
    inStock: true,
  },
  {
    id: 6,
    productName: "Cotton T-Shirt",
    price: 2200,
    quantity: 2,
    category: "Clothing",
    inStock: true,
  },
  {
    id: 7,
    productName: "Notebook Diary",
    price: 600,
    quantity: 5,
    category: "Stationery",
    inStock: true,
  },
  {
    id: 8,
    productName: "Coffee Mug",
    price: 950,
    quantity: 1,
    category: "Kitchenware",
    inStock: true,
  },
  {
    id: 9,
    productName: "USB-C Cable",
    price: 850,
    quantity: 2,
    category: "Electronics",
    inStock: true,
  },
  {
    id: 10,
    productName: "Desk Lamp",
    price: 3800,
    quantity: 1,
    category: "Home Decor",
    inStock: true,
  },
];

const search = (products, name) => {
  const matched = [];
  for (const product of products) {
    if (product.productName.toLowerCase().includes(name.toLowerCase())) {
      matched.push(product);
    }
  }

  return matched;
};
const result = search(shoppingCart, "lamp");
console.log(result);
