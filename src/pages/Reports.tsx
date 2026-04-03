import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, Calendar } from "lucide-react";

const reports = [
  { id: 1, name: "Research_Paper_Final - Plagiarism Report", date: "Jan 15, 2024", score: 12, pages: 4 },
  { id: 2, name: "Assignment_3_CS101 - Plagiarism Report", date: "Jan 14, 2024", score: 67, pages: 3 },
  { id: 3, name: "Literature_Review - Plagiarism Report", date: "Jan 13, 2024", score: 8, pages: 6 },
  { id: 4, name: "Thesis_Chapter_2 - Plagiarism Report", date: "Jan 12, 2024", score: 45, pages: 5 },
];

const Reports = () => (
  <DashboardLayout>
    <div className="mb-8">
      <h1 className="font-heading text-2xl font-bold text-foreground">Reports</h1>
      <p className="text-sm text-muted-foreground">Download detailed plagiarism analysis reports</p>
    </div>

    <div className="grid gap-4">
      {reports.map((r) => (
        <Card key={r.id} className="transition-shadow hover:shadow-md">
          <CardContent className="flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">{r.name}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {r.date}</span>
                  <span>•</span>
                  <span>{r.pages} pages</span>
                  <span>•</span>
                  <span className={r.score > 40 ? "text-destructive" : r.score > 20 ? "text-yellow-600" : "text-success"}>
                    {r.score}% similarity
                  </span>
                </div>
              </div>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" /> Download
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  </DashboardLayout>
);

export default Reports;
