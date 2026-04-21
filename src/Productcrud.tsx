import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell,
  TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import { Link } from 'react-router-dom';

const Productcrud = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("customProducts"); if (stored) {
      setProducts(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("customProducts", JSON.stringify(products));
  }, [products]);

  const addProduct = () => {
    if (!name || !price) return;

    const newProduct = {
      id: Date.now(),
      brand: name,              
      price: Number(price),     
      discountPercentage: 0,    
      rating: 0,                
    };

    setProducts([...products, newProduct]);
    setName("");
    setPrice("");
  };

  const deleteProduct = (id: number) => {
    const updated = products.filter((item) => item.id !== id);
    setProducts(updated);
  };

  return (
    <><div>
      <h1 className="text-2xl font-bold mb-5">Product</h1></div>
      <div className='flex justify-end w-full gap-4'>

        <Link to="/" className="bg-blue-500 text-white py-2 px-4 rounded">
          Products
        </Link>
      
      </div>
      <div className="p-10 max-w-2xl mx-auto">

        <div className="flex gap-4 mb-6">
          <Input
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input
            placeholder="Price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <Button onClick={addProduct}>Add</Button>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {products.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.brand}</TableCell>             
                 <TableCell>₹ {item.price}</TableCell>
                <TableCell>
                  <Button
                    variant="destructive"
                    onClick={() => deleteProduct(item.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

      </div>
    </>
  );
};

export default Productcrud;