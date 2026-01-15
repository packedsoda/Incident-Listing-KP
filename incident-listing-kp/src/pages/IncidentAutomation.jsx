import React, { useState, useEffect } from "react";
import axios from "axios";
import { Calendar as CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

import { StatsCards } from "@/components/incident/StatsCard";
import { InputSection } from "@/components/incident/InputSection";
import { OutputSection } from "@/components/incident/OutputSection";

const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

const IncidentAutomation = () => {
  const [inputText, setInputText] = useState("");
  const [resultText, setResultText] = useState("");

  const [loading, setLoading] = useState(false);
  const [progressVal, setProgressVal] = useState(0);
  const [autoCopy, setAutoCopy] = useState(false);
  const [date, setDate] = useState(new Date());

  const [countInput, setCountInput] = useState(0);
  const [countOutput, setCountOutput] = useState(0);
  const [stats, setStats] = useState({
    ftthAkses: 0,
    ftthFeeder: 0,
    ftthBackbone: 0,
    ftthDistribusi: 0,
    critical: 0,
  });

  useEffect(() => {
    const inputMatches = inputText.match(/OPEN\s+\d+/g);
    setCountInput(inputMatches ? inputMatches.length : 0);
  }, [inputText]);

  useEffect(() => {
    if (!resultText) {
      setStats({
        ftthAkses: 0,
        ftthFeeder: 0,
        ftthBackbone: 0,
        ftthDistribusi: 0,
        critical: 0,
      });
      setCountOutput(0);
      return;
    }

    const outputMatches = resultText.match(/^\d{10,12}$/gm);
    setCountOutput(outputMatches ? outputMatches.length : 0);

    const cFtthAkses = (resultText.match(/FTTH AKSES/g) || []).length;
    const cFtthFeeder = (resultText.match(/FTTH FEEDER/g) || []).length;
    const cFtthBackbone = (resultText.match(/FTTH BACKBONE/g) || []).length;
    const cFtthDistribusi = (resultText.match(/FTTH DISTRIBUSI/g) || []).length;

    const cCritical = (resultText.match(/\d+\s*HARI/g) || []).length;

    setStats({
      ftthAkses: cFtthAkses,
      ftthFeeder: cFtthFeeder,
      ftthBackbone: cFtthBackbone,
      ftthDistribusi: cFtthDistribusi,
      critical: cCritical,
    });
  }, [resultText]);

  const handleProcess = async () => {
    if (!inputText.trim())
      return alert("Mohon isi data mentah dari ICRM terlebih dahulu!");

    setLoading(true);
    setProgressVal(10);
    const interval = setInterval(() => {
      setProgressVal((prev) => (prev >= 90 ? 90 : prev + 10));
    }, 300);

    try {
      const response = await axios.post(`${baseUrl}/api/process-incident`, {
        dataRaw: inputText,
      });
      clearInterval(interval);
      setProgressVal(100);
      setResultText(response.data.result);
      if (autoCopy) {
        navigator.clipboard.writeText(response.data.result);
        console.log("Auto-copied!");
      }
    } catch (error) {
      clearInterval(interval);
      setProgressVal(0);
      alert("Gagal terhubung ke Backend!");
    }
    setLoading(false);
  };

  const handleClear = () => {
    setInputText("");
    setResultText("");
    setProgressVal(0);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-white border-b flex items-center justify-between px-8 shadow-sm shrink-0 z-10">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-slate-800">
              Otomasi Listing Incident
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-[240px] justify-start text-left font-normal border-slate-200",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4 text-slate-500" />
                  {date ? (
                    date.toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  ) : (
                    <span>Pilih Tanggal</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50/50">
          <StatsCards
            countInput={countInput}
            countOutput={countOutput}
            stats={stats}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full pb-10">
            <InputSection
              inputText={inputText}
              setInputText={setInputText}
              handleProcess={handleProcess}
              handleClear={handleClear}
              loading={loading}
              progressVal={progressVal}
              autoCopy={autoCopy}
              setAutoCopy={setAutoCopy}
            />
            <OutputSection resultText={resultText} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default IncidentAutomation;
