import React from "react";
import { ListTodo, Hammer } from "lucide-react";

export default function MySubmissionsPage() {
  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[70vh] text-center">
      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
        <ListTodo className="w-10 h-10 text-primary" />
      </div>
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">My Submissions</h1>
      <p className="text-muted-foreground text-lg max-w-lg mb-8">
        Track candidate submissions and hiring pipelines. This module is currently under construction and will be available in Phase 2.
      </p>
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500/10 text-amber-600 font-medium">
        <Hammer className="w-4 h-4" />
        Coming Soon
      </div>
    </div>
  );
}
