import { useState, useEffect } from "react";

const API = process.env.REACT_APP_API_URL;

// --- ICONS (SVG) ---
const Icons = {
  Trash: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
  ),
  Edit: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
  ),
  Refresh: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>
  ),
  X: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
  ),
  Plus: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
  ),
  Calendar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
  ),
  MapPin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
  )
};

export default function ManageGallery() {
  const [list, setList] = useState([]);
  
  // Form for NEW Gallery
  const [form, setForm] = useState({
    title: "",
    location: "",
    date: "",
    description: "",
  });

  // Form for EDITING existing Gallery
  const [editForm, setEditForm] = useState({
    id: "",
    title: "",
    location: "",
    date: "",
    description: "",
  });
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [photos, setPhotos] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const load = async () => {
    try {
      const res = await fetch(`${API}/api/gallery/all`);
      const data = await res.json();
      setList(data);
    } catch {
      showToast("Failed to load gallery", "error");
    }
  };

  // ---------- FILE HANDLING ----------
  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    if (photos.length + selected.length > 5) {
      return showToast("Maximum 5 images allowed", "error");
    }
    setPhotos((prev) => [...prev, ...selected]);
  };

  const removePhoto = (i) => setPhotos((prev) => prev.filter((_, idx) => idx !== i));

  // ---------- CREATE SUBMIT ----------
  const submit = async (e) => {
    e.preventDefault();
    if (!photos.length) return showToast("Please select at least one image", "error");

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    photos.forEach((p) => fd.append("images", p));

    try {
      const res = await fetch(`${API}/api/gallery/add`, {
        method: "POST",
        headers: { Authorization: localStorage.getItem("adminToken") },
        body: fd,
      });

      const text = await res.text();
      let data;
      try { data = JSON.parse(text); } catch { throw new Error("Server error"); }

      if (!res.ok) throw new Error(data.msg || "Upload failed");

      showToast("Gallery added successfully!");
      setPhotos([]);
      setForm({ title: "", location: "", date: "", description: "" });
      load();
    } catch (err) {
      console.error(err);
      showToast(err.message, "error");
    }
  };

  // ---------- EDIT LOGIC ----------
  const openEditModal = (item) => {
    setEditForm({
      id: item._id,
      title: item.title,
      location: item.location,
      date: item.date,
      description: item.description,
    });
    setIsEditModalOpen(true);
  };

  const saveEdit = async () => {
    try {
      const res = await fetch(`${API}/api/gallery/${editForm.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: localStorage.getItem("adminToken"),
        },
        body: JSON.stringify({
          title: editForm.title,
          location: editForm.location,
          date: editForm.date,
          description: editForm.description,
        }),
      });

      if (!res.ok) throw new Error("Failed to update details");
      
      showToast("Details updated!");
      setIsEditModalOpen(false);
      load();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  // ---------- DELETE & PHOTO OPS ----------
  const deleteEvent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this entire event?")) return;
    try {
      await fetch(`${API}/api/gallery/${id}`, {
        method: "DELETE",
        headers: { Authorization: localStorage.getItem("adminToken") },
      });
      load();
      showToast("Event deleted");
    } catch (err) {
      showToast("Delete failed", "error");
    }
  };

  const deletePhoto = async (eid, pid) => {
    if (!window.confirm("Delete this photo?")) return;
    try {
      await fetch(`${API}/api/gallery/${eid}/photo/${pid}`, {
        method: "DELETE",
        headers: { Authorization: localStorage.getItem("adminToken") },
      });
      load();
      showToast("Photo removed");
    } catch (err) {
      showToast("Failed to remove photo", "error");
    }
  };

  const replacePhoto = async (eid, pid, file) => {
    const fd = new FormData();
    fd.append("image", file);
    try {
      await fetch(`${API}/api/gallery/${eid}/photo/${pid}`, {
        method: "PUT",
        headers: { Authorization: localStorage.getItem("adminToken") },
        body: fd,
      });
      load();
      showToast("Photo updated");
    } catch (err) {
      showToast("Failed to update photo", "error");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-green-100 pb-20">
      
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed bottom-6 right-6 px-6 py-4 rounded-xl shadow-2xl text-white font-medium z-50 animate-bounce-in ${toast.type === "error" ? "bg-red-500" : "bg-[rgb(22_163_74)]"}`}>
          {toast.msg}
        </div>
      )}

      {/* Header */}
   

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* --- SECTION 1: UPLOAD FORM (TOP/UP) --- */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden mb-10">
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center gap-3">
            <div className="bg-[rgb(22_163_74)]/10 text-[rgb(22_163_74)] p-2 rounded-lg">
              <Icons.Plus />
            </div>
            <h2 className="font-bold text-slate-700 text-lg">Create New Gallery</h2>
          </div>

          <form onSubmit={submit} className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Left: Inputs */}
              <div className="md:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Title</label>
                    <input
                      placeholder="Event Title"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-[rgb(22_163_74)] focus:border-[rgb(22_163_74)] outline-none transition-all"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Location</label>
                    <input
                      placeholder="City, Country"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-[rgb(22_163_74)] outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-[rgb(22_163_74)] outline-none text-sm"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Description</label>
                  <textarea
                    placeholder="Write a description..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-[rgb(22_163_74)] outline-none h-24 resize-none text-sm"
                    required
                  />
                </div>
              </div>

              {/* Right: Photo Upload */}
              <div className="md:col-span-5 flex flex-col">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Photos ({photos.length}/5)</label>
                
                <div className="flex-1 border-2 border-dashed border-slate-300 rounded-xl p-4 flex flex-col items-center justify-center text-center relative group transition-colors hover:border-[rgb(22_163_74)] hover:bg-green-50/30">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    disabled={photos.length >= 5}
                  />
                  <div className="text-slate-400 group-hover:text-[rgb(22_163_74)] transition-colors mb-2">
                    <Icons.Plus />
                  </div>
                  <p className="text-sm font-medium text-slate-600">Click to upload</p>
                  <p className="text-xs text-slate-400 mt-1">Max 5 images</p>
                </div>

                {/* Photo Previews Horizontal Strip */}
                {photos.length > 0 && (
                  <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                    {photos.map((f, i) => (
                      <div key={i} className="relative h-16 w-16 shrink-0 rounded-lg overflow-hidden shadow-sm group border border-slate-200">
                        <img src={URL.createObjectURL(f)} className="w-full h-full object-cover" alt="" />
                        <button
                          type="button"
                          onClick={() => removePhoto(i)}
                          className="absolute inset-0 bg-red-500/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
                        >
                          <Icons.X />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                disabled={!photos.length}
                className="bg-[rgb(22_163_74)] hover:bg-green-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-green-200 transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
              >
                <span>Upload Gallery</span>
                <Icons.Plus />
              </button>
            </div>
          </form>
        </div>

        {/* --- SECTION 2: GALLERY LIST (BOTTOM/BELOW) --- */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <span className="w-2 h-8 bg-[rgb(22_163_74)] rounded-full"></span>
            Active Galleries
          </h2>
          <span className="text-sm font-medium text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full shadow-sm">{list.length} Events</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {list.map((ev) => (
            <div key={ev._id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 group">
              
              {/* Card Image Grid (Top of Card) */}
              <div className="bg-slate-100 p-3 grid grid-cols-3 gap-2 h-48">
                {ev.images.map((img) => (
                  <div key={img._id} className="relative rounded-lg overflow-hidden border border-slate-200 group-hover:border-[rgb(22_163_74)] transition-colors">
                    <img src={img.url} className="w-full h-full object-cover" alt="" />
                    
                    {/* Overlay Actions */}
                    <div className="absolute inset-0 bg-slate-900/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <label className="bg-white text-slate-800 p-1.5 rounded hover:bg-green-50 hover:text-[rgb(22_163_74)] cursor-pointer transition-colors shadow-sm" title="Replace">
                        <Icons.Refresh />
                        <input
                          hidden
                          type="file"
                          accept="image/*"
                          onChange={(e) => replacePhoto(ev._id, img._id, e.target.files[0])}
                        />
                      </label>
                      <button onClick={() => deletePhoto(ev._id, img._id)} className="bg-red-500 text-white p-1.5 rounded hover:bg-red-600 transition-colors shadow-sm" title="Delete">
                        <Icons.Trash />
                      </button>
                    </div>
                  </div>
                ))}
                {ev.images.length === 0 && (
                  <div className="col-span-3 flex items-center justify-center text-slate-400 text-sm italic">
                    No images
                  </div>
                )}
              </div>

              {/* Card Content (Bottom of Card) */}
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-slate-800 line-clamp-1">{ev.title}</h3>
                  <div className="flex gap-1">
                    <button onClick={() => openEditModal(ev)} className="p-1.5 text-slate-400 hover:text-[rgb(22_163_74)] hover:bg-green-50 rounded-lg transition-colors" title="Edit">
                      <Icons.Edit />
                    </button>
                    <button onClick={() => deleteEvent(ev._id)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                      <Icons.Trash />
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-3 font-medium">
                  <span className="flex items-center gap-1">
                    <span className="text-[rgb(22_163_74)]"><Icons.MapPin /></span> {ev.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="text-[rgb(22_163_74)]"><Icons.Calendar /></span> {ev.date}
                  </span>
                </div>

                <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                  {ev.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {list.length === 0 && (
           <div className="text-center py-16 border-2 border-dashed border-slate-200 rounded-3xl bg-white/50">
             <p className="text-slate-500 font-medium">No galleries found. Create one above!</p>
           </div>
        )}
      </main>

      {/* EDIT MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={() => setIsEditModalOpen(false)}></div>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative z-10 animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-800">Edit Details</h3>
              <button onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <Icons.X />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
               <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Title</label>
                  <input
                    value={editForm.title}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[rgb(22_163_74)] outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Date</label>
                    <input
                      type="date"
                      value={editForm.date}
                      onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[rgb(22_163_74)] outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Location</label>
                    <input
                      value={editForm.location}
                      onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[rgb(22_163_74)] outline-none text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Description</label>
                  <textarea
                    value={editForm.description}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[rgb(22_163_74)] outline-none h-24 resize-none text-sm"
                  />
                </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
              <button onClick={() => setIsEditModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-200 rounded-lg font-medium transition-colors">Cancel</button>
              <button onClick={saveEdit} className="px-4 py-2 bg-[rgb(22_163_74)] hover:bg-green-700 text-white rounded-lg font-medium shadow-md transition-colors">Save Changes</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}