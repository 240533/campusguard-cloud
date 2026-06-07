import React, { useState, useEffect } from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';
import { Shield, AlertTriangle, Radio, Bell } from 'lucide-react';

const API_URL = "http://YOUR_AZURE_IP:5000/api";
const ALERT_URL = "http://YOUR_AZURE_IP:6001";

const GuardCard = ({ guard }) => {
  const [signalData, setSignalData] = useState(
    new Array(20).fill(0).map(() => ({ val: guard.signal }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setSignalData(prev => [
        ...prev.slice(1),
        { val: Math.max(20, Math.min(99, guard.signal + (Math.random() * 6 - 3))) }
      ]);
    }, 1000);
    return () => clearInterval(interval);
  }, [guard.signal]);

  const isAlert = guard.status === "ALERT";
  const isPatrol = guard.status === "PATROL";

  const signalColor = guard.signal > 75 ? "#22c55e" : guard.signal > 50 ? "#f59e0b" : "#ef4444";

  return (
    <div className={`rounded-xl border bg-slate-900 p-4 transition-all duration-500 ${
      isAlert ? 'border-red-500 ring-1 ring-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]' :
      isPatrol ? 'border-amber-900/50' : 'border-slate-800'
    }`}>
      <div className="flex justify-between items-center mb-3">
        <div>
          <h3 className="text-md font-bold text-white uppercase">{guard.name}</h3>
          <p className="text-[10px] text-slate-500 font-mono">{guard.id} · {guard.zone}</p>
        </div>
        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
          isAlert ? 'bg-red-900 text-red-300 animate-pulse' :
          isPatrol ? 'bg-amber-900/60 text-amber-400' :
          'bg-green-900/40 text-green-400'
        }`}>
          {guard.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="bg-slate-800/40 p-2 rounded-lg border border-slate-800">
          <div className="flex items-center gap-2 mb-1">
            <Radio size={14} style={{ color: signalColor }} />
            <span className="text-[9px] text-slate-500 uppercase">Signal</span>
          </div>
          <p className="text-xl font-black font-mono" style={{ color: signalColor }}>
            {Math.round(guard.signal)}%
          </p>
        </div>
        <div className="bg-slate-800/40 p-2 rounded-lg border border-slate-800">
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle size={14} className={guard.incidents > 0 ? "text-red-500" : "text-slate-600"} />
            <span className="text-[9px] text-slate-500 uppercase">Incidents</span>
          </div>
          <p className={`text-xl font-black font-mono ${guard.incidents > 0 ? 'text-red-400' : 'text-slate-400'}`}>
            {guard.incidents}
          </p>
        </div>
      </div>

      <div className="h-16 w-full bg-black/40 rounded border border-slate-800/50">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={signalData}>
            <YAxis hide domain={[0, 100]} />
            <Line
              type="monotone"
              dataKey="val"
              stroke={signalColor}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default function App() {
  const [guards, setGuards] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const gRes = await fetch(`${API_URL}/guards`);
        setGuards(await gRes.json());

        const aRes = await fetch(`${ALERT_URL}/alerts`);
        setAlerts(await aRes.json());
      } catch (e) {
        console.error("Sync Error:", e);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  const activeIncidents = guards.filter(g => g.status === "ALERT").length;
  const avgSignal = guards.length > 0
    ? Math.round(guards.reduce((a, g) => a + g.signal, 0) / guards.length)
    : 0;

  return (
    <div className="flex h-screen w-screen bg-slate-950 text-slate-100 overflow-hidden">
      <div className="flex-1 flex flex-col p-6 overflow-y-auto">
        <header className="flex justify-between items-center mb-6 border-b border-slate-900 pb-4">
          <div>
            <h1 className="text-2xl font-black tracking-tighter">
              CAMPUS<span className="text-amber-500">GUARD</span>
            </h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
              Security Operations Center
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest">Live Feed</span>
          </div>
        </header>

        <div className="grid grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">Guards On Duty</p>
            <p className="text-3xl font-black text-green-400 font-mono">{guards.length}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">Active Incidents</p>
            <p className="text-3xl font-black text-red-400 font-mono">{activeIncidents}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">Zones Monitored</p>
            <p className="text-3xl font-black text-blue-400 font-mono">8</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">Avg Signal</p>
            <p className={`text-3xl font-black font-mono ${avgSignal > 75 ? 'text-green-400' : avgSignal > 50 ? 'text-amber-400' : 'text-red-400'}`}>
              {avgSignal}%
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {guards.map(g => <GuardCard key={g.id} guard={g} />)}
        </div>
      </div>

      <aside className="w-80 border-l border-slate-900 bg-slate-900/20 p-5 flex flex-col">
        <h2 className="text-xs font-bold text-amber-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
          <Bell size={14} /> Incident Alerts
        </h2>
        <div className="flex-1 space-y-3 overflow-y-auto pr-2 mb-6">
          {alerts.map(alert => (
            <div key={alert.id} className="p-3 bg-red-950/20 border border-red-900/30 rounded-lg">
              <div className="flex justify-between text-[9px] font-bold text-red-400 mb-1">
                <span>{alert.time}</span>
                <span>{alert.zone}</span>
              </div>
              <p className="text-xs font-bold text-white leading-tight">{alert.guardName}</p>
              <p className="text-[10px] text-slate-500 mt-1 italic font-mono">{alert.message}</p>
            </div>
          ))}
          {alerts.length === 0 && (
            <div className="text-center py-10 opacity-20">
              <Shield className="mx-auto mb-2" />
              <p className="text-[10px] uppercase font-bold">No active alerts</p>
            </div>
          )}
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <h3 className="text-[9px] text-slate-500 uppercase tracking-widest mb-3 font-bold">Zone Status</h3>
          {[
            { zone: "Main Gate", status: "CLEAR" },
            { zone: "Block-A", status: "WATCHING" },
            { zone: "Library", status: "CLEAR" },
            { zone: "Parking Lot", status: "BREACH" },
            { zone: "Cafeteria", status: "CLEAR" },
            { zone: "Labs", status: "WATCHING" },
            { zone: "Admin Block", status: "BREACH" },
            { zone: "Sports Ground", status: "CLEAR" },
          ].map(({ zone, status }) => (
            <div key={zone} className="flex justify-between items-center py-1.5 border-b border-slate-800/50 last:border-0">
              <span className="text-[10px] text-slate-400">{zone}</span>
              <span className={`text-[9px] font-bold ${
                status === 'CLEAR' ? 'text-green-400' :
                status === 'WATCHING' ? 'text-amber-400' : 'text-red-400'
              }`}>{status}</span>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
