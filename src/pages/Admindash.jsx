import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Home, Users,
  Plus, Trash2, Edit, ShieldCheck, X, User
} from "lucide-react";

export default function AdminDashboard() {
  const [workers, setWorkers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedWorkerId, setSelectedWorkerId] = useState(null);
  const [activePage, setActivePage] = useState("dashboard");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  
  const [newWorker, setNewWorker] = useState({
    username: "", password: "", fullName: "", email: "", phoneNumber: "", role: "STAFF", permissions: []
  });
  
  const [editingWorker, setEditingWorker] = useState({ 
    id: "", username: "", fullName: "", email: "", phoneNumber: "", role: "STAFF", active: true, permissions: [] 
  });

  const [workerToDelete, setWorkerToDelete] = useState(null);

  // Find the currently selected worker object
  const selectedWorker = workers.find(w => w.id === selectedWorkerId);

  // --- API CALL: FETCH USERS ---
  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get("http://159.89.163.107:8080/api/admin/users", {
        withCredentials: true
      });
      const formattedData = response.data.map(user => ({
        id: user.id,
        username: user.username,
        name: user.fullName,
        role: user.role,
        status: user.active ? "Active" : "Inactive",
        permissions: user.permissions || [],
        email: user.email || "",
        phoneNumber: user.phoneNumber || ""
      }));
      setWorkers(formattedData);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // --- API CALL: TOGGLE PERMISSION ---
  const togglePermission = async (permissionName, currentValue) => {
    try {
      const worker = workers.find(w => w.id === selectedWorkerId);
      const payload = {
        username: worker.username,
        permission: permissionName,
        assigned: !currentValue
      };

      await axios.get(
        "http://159.89.163.107:8080/api/admin/users/permissions",
        { params: payload, withCredentials: true }
      );

      setWorkers(prev => prev.map(w =>
        w.id === selectedWorkerId
          ? { ...w, permissions: currentValue ? w.permissions.filter(p => p !== permissionName) : [...w.permissions, permissionName] }
          : w
      ));
    } catch (err) {
      alert("Error: Could not update permission on server.");
    }
  };

  // --- API CALL: ADD WORKER ---
  const handleAddWorker = async () => {
    try {
      setIsLoading(true);
      const payload = { ...newWorker, active: true };
      await axios.post("http://159.89.163.107:8080/api/admin/users", payload, { withCredentials: true });
      
      setShowAddModal(false);
      setNewWorker({ username: "", password: "", fullName: "", email: "", phoneNumber: "", role: "STAFF", permissions: [] });
      fetchUsers(); // Refresh list to get new ID
      alert("Worker added successfully!");
    } catch (err) { 
      alert("Failed to add worker. Username may already exist."); 
    } finally { 
      setIsLoading(false); 
    }
  };

  // --- API CALL: EDIT WORKER ---
  const handleEditClick = (worker) => {
    setEditingWorker({
      id: worker.id,
      username: worker.username,
      fullName: worker.name,
      email: worker.email,
      phoneNumber: worker.phoneNumber,
      role: worker.role,
      active: worker.status === "Active",
      permissions: worker.permissions
    });
    setShowEditModal(true);
  };

  const handleUpdateWorker = async () => {
    try {
      setIsLoading(true);
      const payload = {
        username: editingWorker.username,
        fullName: editingWorker.fullName,
        email: editingWorker.email,
        phoneNumber: editingWorker.phoneNumber,
        role: editingWorker.role,
        active: editingWorker.active,
        permissions: editingWorker.permissions
      };

      await axios.post(`http://159.89.163.107:8080/api/admin/users/${editingWorker.id}`, payload, { withCredentials: true });
      setShowEditModal(false);
      fetchUsers();
      alert("Updated successfully!");
    } catch (err) {
      alert("Error: Permission denied or CORS block.");
    } finally {
      setIsLoading(false);
    }
  };

  // --- API CALL: DELETE WORKER ---
  const handleDeleteWorker = async () => {
    try {
      setIsLoading(true);
      await axios.delete(`http://159.89.163.107:8080/api/admin/users/${workerToDelete.id}`, { withCredentials: true });
      setWorkers(prev => prev.filter(w => w.id !== workerToDelete.id));
      setWorkerToDelete(null);
    } catch (err) {
      alert("Failed to delete worker.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-950 text-white font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0b1220] border-r border-white/10 p-5 hidden md:block">
        <div className="flex items-center gap-2 mb-10 px-2">
          <ShieldCheck className="text-emerald-400" />
          <span className="text-lg font-bold">Loom-Link</span>
        </div>
        <nav className="space-y-2">
          <SidebarItem icon={Home} label="Dashboard" active={activePage === "dashboard"} onClick={() => setActivePage("dashboard")} />
          <SidebarItem icon={Users} label="Workers" active={activePage === "workers"} onClick={() => setActivePage("workers")} />
        </nav>
      </aside>

      <main className="flex-1 p-4 md:p-8 overflow-y-auto relative custom-scrollbar">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Worker Management</h1>
          <button onClick={() => setShowAddModal(true)} className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 px-6 py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-emerald-900/20">
            <Plus size={20} /> Add Worker
          </button>
        </header>

        {/* --- ADD MODAL --- */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[70] p-4">
            <div className="bg-[#1e293b] w-full max-w-2xl rounded-2xl border border-slate-700 shadow-2xl overflow-hidden">
              <div className="p-6 border-b border-slate-700 flex justify-between items-center bg-slate-800/30">
                <h2 className="text-xl font-bold flex items-center gap-2"><Plus className="text-emerald-400" /> Create New Worker</h2>
                <button onClick={() => setShowAddModal(false)}><X /></button>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[65vh] overflow-y-auto custom-scrollbar">
                <Input label="Full Name" placeholder="John Doe" value={newWorker.fullName} onChange={(val) => setNewWorker({...newWorker, fullName: val})} />
                <Input label="Username" placeholder="john_doe" value={newWorker.username} onChange={(val) => setNewWorker({...newWorker, username: val})} />
                <Input label="Password" type="password" placeholder="••••••••" value={newWorker.password} onChange={(val) => setNewWorker({...newWorker, password: val})} />
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Role</label>
                  <select value={newWorker.role} onChange={(e) => setNewWorker({...newWorker, role: e.target.value})} className="w-full bg-slate-900 border border-slate-700 p-3 rounded-xl outline-none"><option value="STAFF">STAFF</option><option value="ADMIN">ADMIN</option></select>
                </div>
                <Input label="Email" type="email" placeholder="john@example.com" value={newWorker.email} onChange={(val) => setNewWorker({...newWorker, email: val})} />
                <Input label="Phone" placeholder="9876543210" value={newWorker.phoneNumber} onChange={(val) => setNewWorker({...newWorker, phoneNumber: val})} />
                <div className="md:col-span-2 mt-4">
                  <label className="text-xs font-bold text-slate-500 uppercase mb-3 block">Permissions</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {["INVOICE_CREATE", "INVENTORY_CHECK", "SALES_ANALYTICS", "USER_MANAGEMENT"].map(perm => (
                      <PermissionCard 
                        key={perm} 
                        label={perm.replace("_", " ")} 
                        active={newWorker.permissions.includes(perm)} 
                        onClick={() => setNewWorker({...newWorker, permissions: newWorker.permissions.includes(perm) ? newWorker.permissions.filter(p => p !== perm) : [...newWorker.permissions, perm]})}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-6 bg-slate-800/50 flex gap-4">
                <button onClick={() => setShowAddModal(false)} className="flex-1 py-3 font-bold text-slate-400">Cancel</button>
                <button onClick={handleAddWorker} className="flex-1 bg-emerald-600 py-3 rounded-xl font-bold">{isLoading ? "Creating..." : "Create Worker"}</button>
              </div>
            </div>
          </div>
        )}

        {/* --- EDIT MODAL --- */}
        {showEditModal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[70] p-4">
            <div className="bg-[#1e293b] w-full max-w-2xl rounded-2xl border border-slate-700 shadow-2xl overflow-hidden">
              <div className="p-6 border-b border-slate-700 flex justify-between items-center bg-slate-800/30">
                <h2 className="text-xl font-bold flex items-center gap-2 text-emerald-400"><Edit size={20} /> Edit Worker</h2>
                <button onClick={() => setShowEditModal(false)}><X /></button>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[65vh] overflow-y-auto custom-scrollbar">
                <Input label="Full Name" value={editingWorker.fullName} onChange={(val) => setEditingWorker({...editingWorker, fullName: val})} />
                <Input label="Email" value={editingWorker.email} onChange={(val) => setEditingWorker({...editingWorker, email: val})} />
                <Input label="Phone" value={editingWorker.phoneNumber} onChange={(val) => setEditingWorker({...editingWorker, phoneNumber: val})} />
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Role</label>
                  <select value={editingWorker.role} onChange={(e) => setEditingWorker({...editingWorker, role: e.target.value})} className="w-full bg-slate-900 border border-slate-700 p-3 rounded-xl outline-none"><option value="STAFF">STAFF</option><option value="ADMIN">ADMIN</option></select>
                </div>
                <div className="md:col-span-2 mt-4">
                  <label className="text-xs font-bold text-slate-500 uppercase mb-3 block">Update Permissions</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {["INVOICE_CREATE", "INVENTORY_CHECK", "SALES_ANALYTICS", "USER_MANAGEMENT"].map(perm => (
                      <PermissionCard 
                        key={perm} 
                        label={perm.replace("_", " ")} 
                        active={editingWorker.permissions.includes(perm)} 
                        onClick={() => setEditingWorker({...editingWorker, permissions: editingWorker.permissions.includes(perm) ? editingWorker.permissions.filter(p => p !== perm) : [...editingWorker.permissions, perm]})}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-6 bg-slate-800/50 flex gap-4">
                <button onClick={() => setShowEditModal(false)} className="flex-1 py-3 font-bold text-slate-400">Cancel</button>
                <button onClick={handleUpdateWorker} className="flex-1 bg-emerald-600 py-3 rounded-xl font-bold">{isLoading ? "Saving..." : "Save Changes"}</button>
              </div>
            </div>
          </div>
        )}

        {/* Worker Table */}
        <div className="bg-[#111827] rounded-2xl border border-white/5 shadow-2xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-900/50 text-gray-400 text-xs uppercase tracking-widest">
              <tr><th className="p-4">ID</th><th className="p-4">Name</th><th className="p-4">Role</th><th className="p-4 text-center">Actions</th></tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {workers.map((worker) => (
                <tr key={worker.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="p-4 text-slate-500">#{worker.id}</td>
                  <td onClick={() => setSelectedWorkerId(worker.id)} className="p-4 font-semibold text-emerald-400 cursor-pointer">{worker.name}</td>
                  <td className="p-4 text-slate-300">{worker.role}</td>
                  <td className="p-4 flex justify-center gap-4">
                    <button onClick={() => handleEditClick(worker)} className="text-slate-400 hover:text-emerald-400 p-2 hover:bg-emerald-500/10 rounded-lg transition-colors"><Edit size={18} /></button>
                    <button onClick={() => setWorkerToDelete(worker)} className="text-slate-400 hover:text-rose-400 p-2 hover:bg-rose-500/10 rounded-lg transition-colors"><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* --- DELETE MODAL --- */}
        {workerToDelete && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[80] p-4">
            <div className="bg-[#1e293b] w-full max-w-md rounded-2xl border border-rose-500/30 p-6 shadow-2xl animate-in zoom-in-95">
              <h2 className="text-xl font-bold text-rose-400 mb-4 flex items-center gap-2"><Trash2 /> Confirm Delete</h2>
              <p className="text-slate-400 mb-6">Are you sure you want to delete <span className="text-white font-bold">{workerToDelete.name}</span>?</p>
              <div className="flex gap-3">
                <button onClick={() => setWorkerToDelete(null)} className="flex-1 py-3 text-slate-400">Cancel</button>
                <button onClick={handleDeleteWorker} className="flex-1 bg-rose-600 py-3 rounded-xl font-bold">{isLoading ? "Deleting..." : "Confirm Delete"}</button>
              </div>
            </div>
          </div>
        )}

        {/* --- RIGHT PANEL --- */}
        {selectedWorker && (
          <div className="fixed inset-y-0 right-0 w-full sm:w-[350px] bg-[#1e293b] shadow-2xl z-50 flex flex-col animate-in slide-in-from-right">
            <div className="p-6 flex justify-between items-center border-b border-white/5">
              <h2 className="text-xl font-bold">Worker Profile</h2>
              <button onClick={() => setSelectedWorkerId(null)}><X /></button>
            </div>
            <div className="flex flex-col items-center py-6">
              <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center border-4 border-slate-600 mb-4"><User size={40} className="text-emerald-400" /></div>
              <h3 className="text-xl font-bold">{selectedWorker.name}</h3>
              <p className="text-gray-400 text-xs uppercase font-bold tracking-widest">{selectedWorker.role}</p>
            </div>
            <div className="flex-1 px-6 space-y-6 overflow-y-auto custom-scrollbar">
              <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Access Permissions</h4>
              {["INVENTORY_CHECK", "INVOICE_CREATE", "SALES_ANALYTICS", "USER_MANAGEMENT"].map(p => (
                <PermissionToggle 
                  key={p} 
                  label={p.replace("_", " ")} 
                  active={selectedWorker.permissions.includes(p)} 
                  onToggle={() => togglePermission(p, selectedWorker.permissions.includes(p))} 
                />
              ))}
            </div>
            <div className="p-6"><button onClick={() => setSelectedWorkerId(null)} className="w-full bg-slate-700 py-3 rounded-xl font-bold">Close</button></div>
          </div>
        )}
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #475569; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #64748b; }
      `}</style>
    </div>
  );
}

// Sub-components
function Input({ label, type = "text", value, onChange, placeholder }) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-bold text-slate-500 uppercase">{label}</label>
      <input type={type} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-slate-900 border border-slate-700 p-3 rounded-xl outline-none focus:border-emerald-500" />
    </div>
  );
}

function PermissionCard({ label, active, onClick }) {
  return (
    <div onClick={onClick} className={`p-3 rounded-xl border cursor-pointer transition-all ${active ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-lg shadow-emerald-900/10' : 'bg-slate-900 border-slate-700 text-slate-400'}`}>
      <div className="flex items-center justify-between text-sm font-bold uppercase tracking-tighter">
        {label}
        <div className={`w-2 h-2 rounded-full ${active ? 'bg-emerald-400 animate-pulse' : 'bg-slate-700'}`} />
      </div>
    </div>
  );
}

function PermissionToggle({ label, active, onToggle }) {
  return (
    <div className="flex justify-between items-center group">
      <span className="text-slate-300 text-sm font-semibold">{label}</span>
      <div onClick={onToggle} className={`w-11 h-5 rounded-full relative cursor-pointer transition-colors duration-300 ${active ? 'bg-emerald-500' : 'bg-slate-700'}`}>
        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all duration-300 ${active ? 'right-0.5' : 'left-0.5'}`} />
      </div>
    </div>
  );
}

function SidebarItem({ icon: Icon, label, active, onClick }) {
  return (
    <div onClick={onClick} className={`flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer transition-all ${active ? "bg-emerald-500/10 text-emerald-400" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}>
      <Icon size={20} /> <span className="font-semibold text-sm">{label}</span>
    </div>
  );
}