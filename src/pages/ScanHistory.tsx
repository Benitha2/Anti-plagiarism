import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FileText, Search, Download, Eye } from "lucide-react";

const history = [
  { id: 1, name: "Research_Paper_Final.pdf", date: "2024-01-15", score: 12, words: 3200, status: "original" },
  { id: 2, name: "Assignment_3_CS101.docx", date: "2024-01-14", score: 67, words: 1500, status: "flagged" },
  { id: 3, name: "Literature_Review.pdf", date: "2024-01-13", score: 8, words: 5000, status: "original" },
  { id: 4, name: "Thesis_Chapter_2.docx", date: "2024-01-12", score: 45, words: 4200, status: "flagged" },
  { id: 5, name: "Lab_Report_Bio.pdf", date: "2024-01-11", score: 3, words: 1800, status: "original" },
  { id: 6, name: "Essay_English_Lit.docx", date: "2024-01-10", score: 22, words: 2100, status: "original" },
];

const ScanHistory = () => (
  <DashboardLayout>
    <div className="mb-8 flex items-center justify-between">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">Scan History</h1>
        <p className="text-sm text-muted-foreground">View all your previous plagiarism scans</p>
      </div>
      <div className="relative w-64">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search documents..." className="pl-10" />
      </div>
    </div>

    <Card>
      <CardContent className="p-0">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Document</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Words</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Score</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Status</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item) => (
              <tr key={item.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">{item.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{item.date}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{item.words.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`font-semibold text-sm ${
                    item.score > 40 ? "text-destructive" : item.score > 20 ? "text-yellow-600" : "text-success"
                  }`}>
                    {item.score}%
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    item.status === "original" ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                  }`}>
                    {item.status === "original" ? "Original" : "Flagged"}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="sm"><Download className="h-4 w-4" /></Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export default ScanHistory;
