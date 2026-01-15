import React from "react";
import { Copy, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

export const OutputSection = ({ resultText }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(resultText);
    alert("Berhasil disalin!");
  };

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex justify-between items-center px-1">
        <h3 className="text-sm font-semibold text-green-700 uppercase tracking-wide">
          Hasil Listing Incident
        </h3>
        <Button
          variant="outline"
          size="sm"
          className="h-7 border-green-200 text-green-700 hover:bg-green-50"
          onClick={handleCopy}
        >
          <Copy className="w-3 h-3 mr-1" /> Copy
        </Button>
      </div>

      <Card className="flex-1 flex flex-col shadow-md border-green-100 overflow-hidden bg-green-50/30">
        <CardContent className="flex-1 p-0 relative">
          {resultText ? (
            <Textarea
              readOnly
              className="w-full h-full h-[400px] border-0 focus-visible:ring-0 resize-none p-4 font-mono text-xs md:text-sm bg-transparent text-slate-800"
              value={resultText}
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400">
              <FileText className="w-12 h-12 mb-2 opacity-20" />
              <p className="text-sm">Belum ada hasil proses</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
