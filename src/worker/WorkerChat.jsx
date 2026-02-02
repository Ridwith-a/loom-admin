import React, { useState } from "react";
import { MessageSquare, FileText, Package, LogOut, Send, User } from "lucide-react";

export default function WorkerChat({ user, onLogout }) {
  const [input, setInput] = useState("");
  const permissions = user.permissions || [];

  return (
    <div className="flex h-screen bg-[#020617] text-white">
      {/* SIDEBAR: Gated by Permissions */}
      <aside className="w-64 bg-[#0b1220] border-r border-white/10 p-6 flex flex-col">
        <div className="text-xl font-bold text-emerald-400 mb-10 flex items-center gap-2">
            <MessageSquare size={24}/> AI Chat
        </div>

        <nav className="flex-1 space-y-4">
          <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-emerald-500/10 text-emerald-400 font-bold">
            <MessageSquare size={20}/> Chatbot
          </button>

          {permissions.includes("INVOICE_CREATE") && (
            <button className="w-full flex items-center gap-3 p-3 rounded-xl text-slate-400 hover:bg-white/5 transition-all">
              <FileText size={20}/> Invoices
            </button>
          )}

          {permissions.includes("INVENTORY_CHECK") && (
            <button className="w-full flex items-center gap-3 p-3 rounded-xl text-slate-400 hover:bg-white/5 transition-all">
              <Package size={20}/> Inventory
            </button>
          )}
        </nav>

        <button onClick={onLogout} className="mt-auto flex items-center gap-3 p-3 text-rose-400 hover:bg-rose-400/10 rounded-xl transition-all font-bold">
          <LogOut size={20}/> Logout
        </button>
      </aside>

      {/* CHAT AREA (Gemini Style) */}
      <main className="flex-1 flex flex-col relative">
        <header className="p-6 border-b border-white/5 flex justify-between items-center">
            <div className="text-sm text-slate-400">Model: LoomAI v1.0</div>
            <div className="flex items-center gap-3">
                <span className="font-bold">{user.fullName}</span>
                <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                    <User size={20}/>
                </div>
            </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center text-center">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent mb-4">
                Hello, {user.fullName.split(" ")[0]}
            </h1>
            <p className="text-slate-400 max-w-md text-lg italic">"Your work permissions are active. How can I assist your tasks today?"</p>
        </div>

        {/* Gemini Style Wide Input */}
        <div className="p-8">
            <div className="max-w-3xl mx-auto relative group">
                <input 
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="Ask about inventory, invoices, or help..."
                    className="w-full bg-[#0f172a] border border-slate-700 p-5 pl-7 pr-16 rounded-[2rem] outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/5 shadow-2xl transition-all"
                />
                <button className="absolute right-3 top-3 bg-emerald-600 hover:bg-emerald-500 p-3 rounded-full transition-all active:scale-90">
                    <Send size={20}/>
                </button>
            </div>
            <p className="text-center text-[10px] text-slate-600 mt-4 tracking-widest uppercase">Loom-Link Secure Worker Environment</p>
        </div>
      </main>
    </div>
  );
}