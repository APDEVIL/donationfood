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

export default function SessionTable() {
  const sessions = [
    {
      id: "1",
      device: "Chrome · Windows",
      ip: "192.168.1.1",
      status: "ACTIVE",
    },
  ];

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Device</TableHead>
            <TableHead>IP Address</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {sessions.map((s) => (
            <TableRow key={s.id}>
              <TableCell>{s.device}</TableCell>
              <TableCell>{s.ip}</TableCell>
              <TableCell>
                <Badge variant="secondary">{s.status}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}