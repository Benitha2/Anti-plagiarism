import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

const SettingsPage = () => (
  <DashboardLayout>
    <div className="mb-8">
      <h1 className="font-heading text-2xl font-bold text-foreground">Settings</h1>
      <p className="text-sm text-muted-foreground">Manage your account and preferences</p>
    </div>

    <div className="max-w-2xl space-y-6">
      <Card>
        <CardHeader><CardTitle className="font-heading text-lg">Profile</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>First Name</Label>
              <Input defaultValue="John" />
            </div>
            <div className="space-y-2">
              <Label>Last Name</Label>
              <Input defaultValue="Doe" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input defaultValue="john.doe@university.edu" type="email" />
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="font-heading text-lg">Notifications</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Email notifications</p>
              <p className="text-xs text-muted-foreground">Get notified when a scan completes</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Plagiarism alerts</p>
              <p className="text-xs text-muted-foreground">Alert when similarity exceeds 40%</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="font-heading text-lg">Scan Preferences</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Similarity Threshold (%)</Label>
            <Input type="number" defaultValue="40" className="w-32" />
            <p className="text-xs text-muted-foreground">Documents above this threshold will be flagged</p>
          </div>
        </CardContent>
      </Card>
    </div>
  </DashboardLayout>
);

export default SettingsPage;
