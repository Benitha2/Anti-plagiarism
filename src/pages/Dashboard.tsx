import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Upload, AlertTriangle, CheckCircle, TrendingUp, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const stats = [
  { icon: FileText, label: "Total Scans", value: "128", color: "text-primary", bg: "bg-primary/10" },
  { icon: CheckCircle, label: "Original", value: "94", color: "text-success", bg: "bg-success/10" },
  { icon: AlertTriangle, label: "Flagged", value: "34", color: "text-destructive", bg: "bg-destructive/10" },
  { icon: Clock, label: "Avg. Time", value: "12s", color: "text-primary", bg: "bg-primary/10" },
];

const recentScans = [
  { name: "Research_Paper_Final.pdf", date: "2 hours ago", score: 12, status: "original" },
  { name: "Assignment_3_CS101.docx", date: "5 hours ago", score: 67, status: "flagged" },
  { name: "Literature_Review.pdf", date: "1 day ago", score: 8, status: "original" },
  { name: "Thesis_Chapter_2.docx", date: "2 days ago", score: 45, status: "flagged" },
  { name: "Lab_Report_Bio.pdf", date: "3 days ago", score: 3, status: "original" },
];

const Dashboard = () => (
  <DashboardLayout>
    <div className="mb-8">
      <h1 className="font-heading text-2xl font-bold text-foreground">Dashboard</h1>
      <p className="text-sm text-muted-foreground">Overview of your plagiarism checks</p>
    </div>

    {/* Stats */}
    <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s) => (
        <Card key={s.label}>
          <CardContent className="flex items-center gap-4 p-6">
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${s.bg}`}>
              <s.icon className={`h-6 w-6 ${s.color}`} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="font-heading text-2xl font-bold text-foreground">{s.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>

    {/* Quick action + Recent */}
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="font-heading text-lg">Quick Scan</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4 pb-8">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
            <Upload className="h-10 w-10 text-primary" />
          </div>
          <p className="text-center text-sm text-muted-foreground">Upload a document to check for plagiarism</p>
          <Link to="/dashboard/upload">
            <Button className="gap-2">
              <Upload className="h-4 w-4" /> Upload Document
            </Button>
          </Link>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="font-heading text-lg">Recent Scans</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentScans.map((scan) => (
              <div key={scan.name} className="flex items-center justify-between rounded-lg border border-border p-3">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{scan.name}</p>
                    <p className="text-xs text-muted-foreground">{scan.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    scan.status === "original"
                      ? "bg-success/10 text-success"
                      : "bg-destructive/10 text-destructive"
                  }`}>
                    {scan.score}% match
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  </DashboardLayout>
);

export default Dashboard;
