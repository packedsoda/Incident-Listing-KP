import React from "react";
import { Trash2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export const InputSection = ({
  inputText,
  setInputText,
  handleProcess,
  handleClear,
  loading,
  progressVal,
  autoCopy,
  setAutoCopy,
}) => {
  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex justify-between items-center px-1">
        <h3 className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
          Input Data
        </h3>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-red-500 hover:text-red-600 hover:bg-red-50"
            >
              <Trash2 className="w-3 h-3 mr-1" /> Clear
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Hapus Input?</AlertDialogTitle>
              <AlertDialogDescription>
                Data yang sudah di-paste akan hilang.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Batal</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleClear}
                className="bg-red-600 hover:bg-red-700"
              >
                Hapus
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      <Card className="flex-1 flex flex-col shadow-md border-slate-200 overflow-hidden">
        <CardContent className="flex-1 p-0">
          <Textarea
            placeholder="Paste data dari ICRM di sini..."
            className="w-full h-full h-[400px] border-0 focus-visible:ring-0 resize-none p-4 font-mono text-xs md:text-sm bg-white"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
        </CardContent>
        <CardFooter className="bg-slate-50 border-t p-3 flex justify-between items-center shrink-0">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="autocopy"
              checked={autoCopy}
              onCheckedChange={setAutoCopy}
            />
            <label
              htmlFor="autocopy"
              className="text-xs font-medium text-slate-600 cursor-pointer"
            >
              Auto-copy hasil
            </label>
          </div>
          <Button
            onClick={handleProcess}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 w-32 shadow-md transition-all active:scale-95"
          >
            {loading ? (
              "..."
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" /> Proses
              </>
            )}
          </Button>
        </CardFooter>
        {loading && (
          <Progress
            value={progressVal}
            className="h-1 rounded-none bg-blue-100"
          />
        )}
      </Card>
    </div>
  );
};
