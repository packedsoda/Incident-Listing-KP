import React from "react";
import {
  FileText,
  CheckSquare,
  BarChart3,
  Timer,
  AlertTriangle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const StatsCards = ({ countInput, countOutput, stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="shadow-sm border-slate-200">
        <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-sm font-medium text-slate-500">
            Total Input
          </CardTitle>
          <FileText className="h-4 w-4 text-slate-400" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-slate-800">{countInput}</div>
          <p className="text-xs text-slate-400">Incidents</p>
        </CardContent>
      </Card>

      <Card className="shadow-sm border-slate-200">
        <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-sm font-medium text-slate-500">
            FTTH Diproses
          </CardTitle>
          <CheckSquare className="h-4 w-4 text-green-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">{countOutput}</div>
          <p className="text-xs text-green-600/80">Incidents</p>
        </CardContent>
      </Card>

      <Card className="shadow-sm border-slate-200">
        <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-sm font-medium text-slate-500">
            Kelompok
          </CardTitle>
          <BarChart3 className="h-4 w-4 text-blue-500" />
        </CardHeader>
        <CardContent>
          {countOutput === 0 ? (
            <div className="flex flex-col items-center justify-center py-4 text-slate-400">
              <p className="text-xs italic">Belum memproses incident</p>
            </div>
          ) : (
            <div className="space-y-1 text-xs font-medium">
              {stats.ftthAkses > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-600">FTTH Akses:</span>
                  <span className="font-bold">{stats.ftthAkses}</span>
                </div>
              )}
              {stats.ftthFeeder > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-600">FTTH Feeder:</span>
                  <span className="font-bold">{stats.ftthFeeder}</span>
                </div>
              )}
              {stats.ftthDistribusi > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-600">FTTH Distribusi:</span>
                  <span className="font-bold">{stats.ftthDistribusi}</span>
                </div>
              )}
              {stats.ftthBackbone > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-600">FTTH Backbone:</span>
                  <span className="font-bold">{stats.ftthBackbone}</span>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <Card
        className={cn(
          "shadow-sm border transition-colors",
          stats.critical > 0
            ? "border-red-200 bg-red-50/50"
            : "border-slate-200"
        )}
      >
        <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
          <CardTitle
            className={cn(
              "text-sm font-medium",
              stats.critical > 0 ? "text-red-600" : "text-slate-500"
            )}
          >
            Durasi {">"} 24 jam
          </CardTitle>
          <Timer
            className={cn(
              "h-4 w-4",
              stats.critical > 0 ? "text-red-500" : "text-slate-400"
            )}
          />
        </CardHeader>
        <CardContent>
          <div
            className={cn(
              "text-2xl font-bold",
              stats.critical > 0 ? "text-red-600" : "text-slate-800"
            )}
          >
            {stats.critical}
          </div>
          <p
            className={cn(
              "text-xs",
              stats.critical > 0
                ? "text-red-500 font-semibold"
                : "text-slate-400"
            )}
          >
            Incidents
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
