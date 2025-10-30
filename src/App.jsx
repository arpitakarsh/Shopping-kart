import { useEffect, useState } from "react";
import { Link, Outlet } from "react-router";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  let total = 0;
  cart.forEach((item) => {
    total += item.quantity;
  });

  const addToCart = (productToAdd) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === productToAdd.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...productToAdd, quantity: 1 }];
      }
    });
  };

  const increase = (product) => {
    setCart((prevCart) => {
      return prevCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    });
  };

  const decrease = (product) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.id === product.id) {
            return { ...item, quantity: item.quantity - 1 };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  if (products.length == 0) {
    return (
      <h1 className="text-center text-4xl text-gray-500 mt-40 animate-pulse">
        Loading ...
      </h1>
    );
  }

  return (
    <>
      <header className="p-4 bg-gradient-to-r from-teal-400 to-teal-600 shadow-lg flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <img src="../public/truck.gif" alt="" className="w-12 rounded-full" />
          <h1 className="text-white font-bold text-xl tracking-wide">
            E-Shop
          </h1>
        </div>

        <ul className="flex space-x-6 text-white text-lg font-semibold">
          <li className="hover:text-yellow-300 transition">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-yellow-300 transition">
            <Link to="/shop">Shop</Link>
          </li>
          <li className="hover:text-yellow-300 transition">
            <Link to="/cart">Cart</Link>
          </li>
        </ul>

        <div className="flex gap-3 items-center bg-white rounded-full px-4 py-1 shadow-md">
          <img src="../public/cart.png" alt="" className="h-8" />
          <p className="font-extrabold text-teal-700 text-xl">{total}</p>
        </div>
      </header>

      <main className="bg-gray-50 min-h-screen">
        <Outlet context={{ products, cart, addToCart, increase, decrease }} />
      </main>
    </>
  );
}

export default App;
