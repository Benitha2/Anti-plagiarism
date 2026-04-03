import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, UserPlus, MoreHorizontal } from "lucide-react";

const users = [
  { id: 1, name: "Dr. Sarah Johnson", email: "sarah.j@uni.edu", role: "lecturer", scans: 45 },
  { id: 2, name: "John Smith", email: "john.s@uni.edu", role: "student", scans: 12 },
  { id: 3, name: "Emily Davis", email: "emily.d@uni.edu", role: "student", scans: 8 },
  { id: 4, name: "Prof. Michael Brown", email: "m.brown@uni.edu", role: "lecturer", scans: 89 },
  { id: 5, name: "Admin User", email: "admin@uni.edu", role: "admin", scans: 200 },
];

const roleBadge = (role: string) => {
  const styles: Record<string, string> = {
    admin: "bg-primary/10 text-primary",
    lecturer: "bg-accent/10 text-accent",
    student: "bg-muted text-muted-foreground",
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${styles[role]}`}>{role}</span>;
};

const ManageUsers = () => (
  <DashboardLayout>
    <div className="mb-8 flex items-center justify-between">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">Manage Users</h1>
        <p className="text-sm text-muted-foreground">View and manage user accounts and roles</p>
      </div>
      <div className="flex gap-3">
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search users..." className="pl-10" />
        </div>
        <Button className="gap-2"><UserPlus className="h-4 w-4" /> Add User</Button>
      </div>
    </div>

    <Card>
      <CardContent className="p-0">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Role</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Scans</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-foreground">{u.name}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{u.email}</td>
                <td className="px-6 py-4">{roleBadge(u.role)}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{u.scans}</td>
                <td className="px-6 py-4 text-right">
                  <Button variant="ghost" size="sm"><MoreHorizontal className="h-4 w-4" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export default ManageUsers;
