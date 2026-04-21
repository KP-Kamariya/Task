import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "./components/ui/button";
import { useState } from "react";

const Datatable = ({ products }: any) => {
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  if (!products || products.length === 0) {
    return <p className="text-center mt-5">No data available</p>;
  }

  const totalPages = Math.max(1, Math.ceil(products.length / itemsPerPage));

  const start = (page - 1) * itemsPerPage;
  const currentData = products.slice(start, start + itemsPerPage);

  return (
    <div className="border rounded-xl p-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Brand</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Discount %</TableHead>
            <TableHead>Rating ⭐</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {currentData.map((item: any, index: number) => (
            <TableRow key={index}>
              <TableCell>{item.brand}</TableCell>
              <TableCell>₹ {item.price}</TableCell>
              <TableCell>{item.discountPercentage}%</TableCell>
              <TableCell>{item.rating}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex justify-center gap-4 mt-4">
        <Button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </Button>

        <span>
          Page {page} / {totalPages}
        </span>

        <Button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default Datatable;