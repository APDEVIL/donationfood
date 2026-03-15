/** biome-ignore-all assist/source/useSortedAttributes: <explanation> */
/** biome-ignore-all assist/source/organizeImports: <explanation> */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { api as trpc } from "@/trpc/react"; // ✅ fixed import
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"DONOR" | "NGO" | "VOLUNTEER" | "ADMIN">("DONOR");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createUserMutation = trpc.user.create.useMutation();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await createUserMutation.mutateAsync({
        name,
        email,
        passwordHash: password,
        role,
      });
      router.push("/dashboard"); // ✅ redirect to dashboard after registration
    } catch (err: any) {
      setError(err.message || "Registration failed");
      setLoading(false);
    }
  };

  const onCancel = () => {
    router.push("/"); // go back to landing page
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Create account</CardTitle>
        </CardHeader>

        <CardContent>
          {/** biome-ignore assist/source/useSortedAttributes: <explanation> */}
<form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <select
                id="role"
                value={role}
                onChange={(e) =>
                  setRole(e.target.value as "DONOR" | "NGO" | "VOLUNTEER" | "ADMIN")
                }
                className="w-full rounded border bg-dark p-2 text-light"
              >
                <option value="DONOR">DONOR</option>
                <option value="NGO">NGO</option>
                <option value="VOLUNTEER">VOLUNTEER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <div className="flex gap-2">
              <Button type="submit" className="flex-1" disabled={loading}>
                {loading ? "Creating account..." : "Register"}
              </Button>
              <Button type="button" variant="outline" className="flex-1" onClick={onCancel}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}