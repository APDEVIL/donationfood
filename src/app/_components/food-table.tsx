// biome-ignore assist/source/organizeImports: <explanation>
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function FoodTable() {
  const foods = [
    {
      id: "1",
      name: "Cooked Rice",
      quantity: "25 Plates",
      status: "AVAILABLE",
      expiry: "2 hours",
    },
  ];

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Food</TableHead>
            <TableHead>Quantity</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Expiry</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {foods.map((food) => (
            <TableRow key={food.id}>
              <TableCell>{food.name}</TableCell>
              <TableCell>{food.quantity}</TableCell>
              <TableCell>
                <Badge>{food.status}</Badge>
              </TableCell>
              <TableCell>{food.expiry}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}