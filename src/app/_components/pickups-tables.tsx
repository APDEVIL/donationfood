/** biome-ignore-all assist/source/organizeImports: <explanation> */
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function PickupTable() {
  const pickups = [
    {
      id: "1",
      food: "Bread Packets",
      ngo: "Helping Hands NGO",
      status: "PENDING",
    },
  ];

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Food</TableHead>
            <TableHead>NGO</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {pickups.map((pickup) => (
            <TableRow key={pickup.id}>
              <TableCell>{pickup.food}</TableCell>
              <TableCell>{pickup.ngo}</TableCell>
              <TableCell>
                <Badge variant="outline">{pickup.status}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}