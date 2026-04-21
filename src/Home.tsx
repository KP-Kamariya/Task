import { useEffect, useState } from "react";
import axios from "axios";
import Datatable from "./Datatable";
import { Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState<any[]>([]);

  const fetchProducts = async () => {
    const res = await axios.get("https://dummyjson.com/products");

    localStorage.setItem("apiProducts", JSON.stringify(res.data.products));
    setProducts(res.data.products);
  };
 useEffect(() => {
  const apiData = localStorage.getItem("apiProducts");
  const customData = localStorage.getItem("customProducts");

  let finalProducts = [];

  if (apiData) {
    finalProducts = JSON.parse(apiData);
  } else {
    fetchProducts(); 
  }

  if (customData) {
    finalProducts = [...finalProducts, ...JSON.parse(customData)];
  }

  setProducts(finalProducts);
}, []);


  return (
    <>
      <div>
        <h1 className="text-2xl font-bold mb-5">Home</h1></div>
      <div className='flex justify-end w-full'>
      
        <Link to="/Productcrud" className="bg-green-500 text-white py-2 px-4 rounded ml-4">
          Add products </Link>
      </div>
      <div className="p-10">
        <h1 className="text-2xl font-bold mb-5">Product Table</h1>

        <Datatable products={products} />
      </div>
    </>
  );
};

export default Home;