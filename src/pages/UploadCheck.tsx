import { useState, useRef } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, FileText, CheckCircle, AlertTriangle, X, Loader2 } from "lucide-react";

type ScanState = "idle" | "uploading" | "analyzing" | "done";

interface MatchedSection {
  text: string;
  source: string;
  similarity: number;
}

const mockResults = {
  score: 32,
  originalContent: 68,
  totalWords: 2450,
  matchedSections: [
    { text: "Machine learning is a subset of artificial intelligence that provides systems the ability to automatically learn and improve from experience.", source: "Wikipedia - Machine Learning", similarity: 95 },
    { text: "The algorithm iterates through the dataset multiple times, adjusting weights based on the error gradient.", source: "Stanford CS229 Notes", similarity: 78 },
    { text: "Neural networks consist of layers of interconnected nodes that process information using connectionist approaches.", source: "Deep Learning Book, Goodfellow et al.", similarity: 88 },
  ] as MatchedSection[],
};

const UploadCheck = () => {
  const [state, setState] = useState<ScanState>("idle");
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    setFile(f);
    setState("uploading");
    let p = 0;
    const interval = setInterval(() => {
      p += 15;
      setProgress(Math.min(p, 100));
      if (p >= 100) {
        clearInterval(interval);
        setState("analyzing");
        setTimeout(() => setState("done"), 2000);
      }
    }, 200);
  };

  const reset = () => {
    setState("idle");
    setFile(null);
    setProgress(0);
  };

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="font-heading text-2xl font-bold text-foreground">Upload & Check</h1>
        <p className="text-sm text-muted-foreground">Upload a document to scan for plagiarism</p>
      </div>

      {state === "idle" && (
        <Card>
          <CardContent className="p-8">
            <div
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]); }}
              className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 p-16 transition-colors hover:border-primary/50 hover:bg-primary/10"
            >
              <Upload className="mb-4 h-12 w-12 text-primary" />
              <p className="mb-2 font-heading text-lg font-semibold text-foreground">Drop your document here</p>
              <p className="mb-4 text-sm text-muted-foreground">or click to browse — PDF, DOCX, TXT supported</p>
              <Button variant="outline">Browse Files</Button>
            </div>
            <input ref={fileRef} type="file" accept=".pdf,.doc,.docx,.txt" className="hidden" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
          </CardContent>
        </Card>
      )}

      {(state === "uploading" || state === "analyzing") && (
        <Card>
          <CardContent className="flex flex-col items-center p-12">
            <Loader2 className="mb-4 h-12 w-12 animate-spin text-primary" />
            <p className="mb-2 font-heading text-lg font-semibold text-foreground">
              {state === "uploading" ? "Uploading document..." : "Analyzing for plagiarism..."}
            </p>
            <p className="mb-6 text-sm text-muted-foreground">{file?.name}</p>
            <Progress value={state === "analyzing" ? 100 : progress} className="h-2 w-64" />
            <p className="mt-2 text-xs text-muted-foreground">
              {state === "uploading" ? `${progress}% uploaded` : "Running N-gram & cosine similarity analysis..."}
            </p>
          </CardContent>
        </Card>
      )}

      {state === "done" && (
        <div className="space-y-6">
          {/* Score overview */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="flex flex-col items-center p-6">
                <div className={`mb-3 flex h-20 w-20 items-center justify-center rounded-full ${
                  mockResults.score > 40 ? "bg-destructive/10" : mockResults.score > 20 ? "bg-yellow-100" : "bg-success/10"
                }`}>
                  <span className={`font-heading text-3xl font-bold ${
                    mockResults.score > 40 ? "text-destructive" : mockResults.score > 20 ? "text-yellow-600" : "text-success"
                  }`}>
                    {mockResults.score}%
                  </span>
                </div>
                <p className="text-sm font-medium text-foreground">Similarity Score</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center p-6">
                <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
                  <CheckCircle className="h-10 w-10 text-success" />
                </div>
                <p className="font-heading text-2xl font-bold text-foreground">{mockResults.originalContent}%</p>
                <p className="text-sm text-muted-foreground">Original Content</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center p-6">
                <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  <FileText className="h-10 w-10 text-primary" />
                </div>
                <p className="font-heading text-2xl font-bold text-foreground">{mockResults.totalWords}</p>
                <p className="text-sm text-muted-foreground">Words Analyzed</p>
              </CardContent>
            </Card>
          </div>

          {/* Matched sections */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                Matched Content ({mockResults.matchedSections.length} sections)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockResults.matchedSections.map((section, i) => (
                <div key={i} className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-destructive">{section.similarity}% match</span>
                    <span className="text-xs text-muted-foreground">Source: {section.source}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground italic">"{section.text}"</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-3">
            <Button className="gap-2">Download Report</Button>
            <Button variant="outline" onClick={reset}>Scan Another Document</Button>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default UploadCheck;
