"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { Search, Plus, MoreHorizontal, ExternalLink, Trash2, Edit3, X, Moon, Sun, LogOut, GripVertical, FolderPlus, Link as LinkIcon, Bookmark } from "lucide-react";
import { useTheme } from "@/components/providers/theme-provider";
import toast from "react-hot-toast";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { theme, toggle } = useTheme();
  const [collections, setCollections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [addingCollection, setAddingCollection] = useState(false);
  const [addingLinkTo, setAddingLinkTo] = useState<string | null>(null);
  const [editingCollection, setEditingCollection] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  const fetchCollections = useCallback(async () => {
    try {
      const res = await fetch("/api/collections");
      if (res.ok) setCollections(await res.json());
    } catch { console.error("Failed to fetch"); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => {
    if (status === "authenticated") fetchCollections();
  }, [status, fetchCollections]);

  // Drag and drop
  const onDragEnd = async (result: DropResult) => {
    const { source, destination, type } = result;
    if (!destination) return;

    if (type === "LINK") {
      const sourceColId = source.droppableId;
      const destColId = destination.droppableId;
      const linkId = result.draggableId;

      // Optimistic update
      setCollections((prev) => {
        const next = JSON.parse(JSON.stringify(prev));
        const sourceCol = next.find((c: any) => c.id === sourceColId);
        const destCol = next.find((c: any) => c.id === destColId);
        if (!sourceCol || !destCol) return prev;

        const [moved] = sourceCol.links.splice(source.index, 1);
        moved.collectionId = destColId;
        destCol.links.splice(destination.index, 0, moved);
        return next;
      });

      // Persist
      try {
        await fetch("/api/links", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: linkId, collectionId: destColId, position: destination.index }),
        });
      } catch { fetchCollections(); }
    }
  };

  // CRUD helpers
  const createCollection = async (name: string, emoji: string, color: string) => {
    try {
      const res = await fetch("/api/collections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, emoji, color }),
      });
      if (res.ok) { fetchCollections(); toast.success("Collection created"); }
    } catch { toast.error("Failed to create collection"); }
  };

  const updateCollection = async (id: string, data: any) => {
    try {
      await fetch("/api/collections", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...data }),
      });
      fetchCollections();
    } catch { toast.error("Failed to update"); }
  };

  const deleteCollection = async (id: string) => {
    try {
      await fetch(`/api/collections?id=${id}`, { method: "DELETE" });
      fetchCollections();
      toast.success("Collection deleted");
    } catch { toast.error("Failed to delete"); }
  };

  const createLink = async (url: string, collectionId: string) => {
    try {
      // Extract domain for favicon
      let domain = "";
      try { domain = new URL(url.startsWith("http") ? url : `https://${url}`).hostname; } catch {}
      const cleanUrl = url.startsWith("http") ? url : `https://${url}`;

      const res = await fetch("/api/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: cleanUrl,
          title: domain.replace("www.", ""),
          favicon: `https://www.google.com/s2/favicons?domain=${domain}&sz=32`,
          collectionId,
        }),
      });
      if (res.ok) { fetchCollections(); toast.success("Link added"); }
    } catch { toast.error("Failed to add link"); }
  };

  const deleteLink = async (id: string) => {
    try {
      await fetch(`/api/links?id=${id}`, { method: "DELETE" });
      fetchCollections();
      toast.success("Link removed");
    } catch { toast.error("Failed to delete"); }
  };

  // Filter by search
  const filteredCollections = collections.map((col) => ({
    ...col,
    links: col.links?.filter((link: any) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return link.title?.toLowerCase().includes(q) || link.url?.toLowerCase().includes(q) || link.description?.toLowerCase().includes(q);
    }),
  })).filter((col) => {
    if (!searchQuery.trim()) return true;
    return col.name.toLowerCase().includes(searchQuery.toLowerCase()) || col.links.length > 0;
  });

  const totalLinks = collections.reduce((acc, c) => acc + (c.links?.length || 0), 0);

  if (status === "loading" || loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-sand-50 dark:bg-ink-950">
        <div className="text-center">
          <div className="font-display text-2xl font-semibold tracking-tight mb-2">Link<span className="text-accent">Board</span></div>
          <div className="text-sm text-ink-400">Loading your links...</div>
        </div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="min-h-screen bg-sand-50 dark:bg-ink-950 text-ink-900 dark:text-ink-100 font-body">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-sand-50/80 dark:bg-ink-950/80 border-b border-ink-200/50 dark:border-ink-700/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-14 flex items-center gap-3">
          <div className="font-display text-lg font-semibold tracking-tight">
            Link<span className="text-accent">Board</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 ml-4 text-xs text-ink-400">
            <Bookmark size={12} /> {totalLinks} links · {collections.length} collections
          </div>

          <div className="flex-1" />

          {/* Search */}
          <div className="relative">
            <div className="flex items-center gap-2 bg-white dark:bg-ink-800 border border-ink-200 dark:border-ink-700 rounded-xl px-3 py-1.5 w-[180px] md:w-[260px] focus-within:w-[220px] md:focus-within:w-[320px] focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20 transition-all">
              <Search size={14} className="text-ink-300 shrink-0" />
              <input
                type="text" placeholder="Search links..."
                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none text-[13px] w-full ring-0 placeholder:text-ink-300"
              />
              {searchQuery && <button onClick={() => setSearchQuery("")} className="text-ink-300 hover:text-ink-500"><X size={13} /></button>}
            </div>
          </div>

          {/* View toggle */}
          <div className="hidden md:flex items-center border border-ink-200 dark:border-ink-700 rounded-lg overflow-hidden">
            <button onClick={() => setViewMode("grid")} className={`px-2.5 py-1.5 text-xs ${viewMode === "grid" ? "bg-ink-900 dark:bg-ink-100 text-white dark:text-ink-900" : "text-ink-400 hover:text-ink-600"} transition-colors`}>Grid</button>
            <button onClick={() => setViewMode("list")} className={`px-2.5 py-1.5 text-xs ${viewMode === "list" ? "bg-ink-900 dark:bg-ink-100 text-white dark:text-ink-900" : "text-ink-400 hover:text-ink-600"} transition-colors`}>List</button>
          </div>

          <button onClick={toggle} className="p-2 rounded-lg border border-ink-200 dark:border-ink-700 text-ink-400 hover:text-ink-600 dark:hover:text-ink-200 transition-colors">
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button onClick={() => signOut({ callbackUrl: "/login" })} className="p-2 rounded-lg border border-ink-200 dark:border-ink-700 text-ink-400 hover:text-red-500 transition-colors" title="Sign out">
            <LogOut size={15} />
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-semibold tracking-tight">
              Welcome back, {session.user.name?.split(" ")[0]}
            </h1>
            <p className="text-sm text-ink-400 mt-1">Your curated collection of links</p>
          </div>
          <button
            onClick={() => setAddingCollection(true)}
            className="flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors self-start"
          >
            <FolderPlus size={16} /> New Collection
          </button>
        </div>

        {/* Collections */}
        <DragDropContext onDragEnd={onDragEnd}>
          <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5" : "space-y-5"}>
            {filteredCollections.map((col) => (
              <div key={col.id} className="bg-white dark:bg-ink-900 border border-ink-200/60 dark:border-ink-700/60 rounded-2xl overflow-hidden hover:shadow-md transition-all">
                {/* Collection header */}
                <div className="px-5 pt-5 pb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg">{col.emoji}</span>
                    {editingCollection === col.id ? (
                      <input
                        autoFocus
                        defaultValue={col.name}
                        className="text-[15px] font-semibold bg-transparent border-b border-accent outline-none"
                        onBlur={(e) => { updateCollection(col.id, { name: e.target.value }); setEditingCollection(null); }}
                        onKeyDown={(e) => { if (e.key === "Enter") { updateCollection(col.id, { name: (e.target as HTMLInputElement).value }); setEditingCollection(null); } }}
                      />
                    ) : (
                      <span className="text-[15px] font-semibold">{col.name}</span>
                    )}
                    <span className="text-[11px] text-ink-400 bg-ink-100 dark:bg-ink-800 px-2 py-0.5 rounded-full">{col.links?.length || 0}</span>
                  </div>

                  <div className="relative">
                    <button onClick={() => setMenuOpen(menuOpen === col.id ? null : col.id)} className="p-1.5 rounded-lg text-ink-300 hover:text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors">
                      <MoreHorizontal size={16} />
                    </button>
                    {menuOpen === col.id && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(null)} />
                        <div className="absolute right-0 top-full mt-1 bg-white dark:bg-ink-800 border border-ink-200 dark:border-ink-700 rounded-xl shadow-lg z-20 py-1 w-40 animate-scale-in">
                          <button onClick={() => { setEditingCollection(col.id); setMenuOpen(null); }} className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-ink-100 dark:hover:bg-ink-700 transition-colors">
                            <Edit3 size={14} /> Rename
                          </button>
                          <button onClick={() => { deleteCollection(col.id); setMenuOpen(null); }} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Links */}
                <Droppable droppableId={col.id} type="LINK">
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`px-3 pb-3 min-h-[60px] transition-colors ${snapshot.isDraggingOver ? "bg-accent/5" : ""}`}
                    >
                      {col.links?.map((link: any, i: number) => (
                        <Draggable key={link.id} draggableId={link.id} index={i}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 transition-all ${
                                snapshot.isDragging
                                  ? "shadow-lg bg-white dark:bg-ink-800 ring-2 ring-accent/30"
                                  : "hover:bg-sand-100 dark:hover:bg-ink-800"
                              }`}
                            >
                              <div {...provided.dragHandleProps} className="text-ink-200 dark:text-ink-600 cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                                <GripVertical size={14} />
                              </div>

                              {link.favicon ? (
                                <img src={link.favicon} alt="" className="w-6 h-6 rounded shrink-0" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                              ) : (
                                <div className="w-6 h-6 rounded bg-accent/10 flex items-center justify-center shrink-0">
                                  <LinkIcon size={12} className="text-accent" />
                                </div>
                              )}

                              <div className="flex-1 min-w-0">
                                <div className="text-[13px] font-medium truncate">{link.title || link.url}</div>
                                <div className="text-[11px] text-ink-400 truncate">{link.url}</div>
                              </div>

                              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                                <a href={link.url} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg text-ink-300 hover:text-accent hover:bg-accent/10 transition-colors">
                                  <ExternalLink size={13} />
                                </a>
                                <button onClick={() => deleteLink(link.id)} className="p-1.5 rounded-lg text-ink-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}

                      {/* Add link */}
                      {addingLinkTo === col.id ? (
                        <AddLinkInline
                          onAdd={(url) => { createLink(url, col.id); setAddingLinkTo(null); }}
                          onCancel={() => setAddingLinkTo(null)}
                        />
                      ) : (
                        <button
                          onClick={() => setAddingLinkTo(col.id)}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[13px] text-ink-300 hover:text-ink-500 hover:bg-sand-100 dark:hover:bg-ink-800 transition-colors mt-1"
                        >
                          <Plus size={14} /> Add link
                        </button>
                      )}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </DragDropContext>

        {/* Empty state */}
        {collections.length === 0 && !loading && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📑</div>
            <h3 className="font-display text-xl font-semibold mb-2">No collections yet</h3>
            <p className="text-sm text-ink-400 mb-6">Create your first collection to start saving links</p>
            <button onClick={() => setAddingCollection(true)} className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-xl text-sm font-semibold transition-colors">
              <FolderPlus size={16} /> Create collection
            </button>
          </div>
        )}
      </main>

      {/* Add Collection Modal */}
      {addingCollection && (
        <AddCollectionModal
          onAdd={(name, emoji, color) => { createCollection(name, emoji, color); setAddingCollection(false); }}
          onClose={() => setAddingCollection(false)}
        />
      )}
    </div>
  );
}

// ── Inline Add Link ──
function AddLinkInline({ onAdd, onCancel }: { onAdd: (url: string) => void; onCancel: () => void }) {
  const [url, setUrl] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  return (
    <div className="flex items-center gap-2 px-2 py-1.5 mt-1">
      <LinkIcon size={14} className="text-ink-300 shrink-0" />
      <input
        ref={inputRef}
        type="text" placeholder="Paste URL..."
        value={url} onChange={(e) => setUrl(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter" && url.trim()) onAdd(url.trim()); if (e.key === "Escape") onCancel(); }}
        className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-ink-300"
      />
      <button onClick={() => url.trim() && onAdd(url.trim())} className="text-xs text-accent font-medium px-2 py-1 hover:bg-accent/10 rounded transition-colors">Add</button>
      <button onClick={onCancel} className="text-ink-300 hover:text-ink-500"><X size={14} /></button>
    </div>
  );
}

// ── Add Collection Modal ──
function AddCollectionModal({ onAdd, onClose }: { onAdd: (name: string, emoji: string, color: string) => void; onClose: () => void }) {
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("📁");
  const [color, setColor] = useState("#E07A5F");
  const emojis = ["📁", "⚡", "🎨", "📚", "🔗", "💡", "🎯", "🚀", "📖", "🛠", "🌍", "⭐"];
  const colors = ["#E07A5F", "#81B29A", "#F2CC8F", "#3D405B", "#E8A87C", "#85CDCA", "#D4A5A5", "#C9B1FF"];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 dark:bg-black/60 animate-fade-in p-4" onClick={onClose}>
      <div className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 rounded-2xl p-6 w-[400px] max-w-full shadow-xl animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <h2 className="font-display text-xl font-semibold mb-5">New Collection</h2>

        <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-wide text-ink-400 mb-1.5">Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-ink-200 dark:border-ink-700 bg-sand-50 dark:bg-ink-800 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all" placeholder="Collection name..." autoFocus onKeyDown={(e) => { if (e.key === "Enter" && name.trim()) onAdd(name.trim(), emoji, color); }} />
        </div>

        <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-wide text-ink-400 mb-1.5">Icon</label>
          <div className="flex flex-wrap gap-1.5">
            {emojis.map((e) => (
              <button key={e} onClick={() => setEmoji(e)} className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg transition-all ${emoji === e ? "bg-accent/10 ring-2 ring-accent" : "hover:bg-ink-100 dark:hover:bg-ink-800"}`}>{e}</button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-xs font-semibold uppercase tracking-wide text-ink-400 mb-1.5">Color</label>
          <div className="flex gap-2">
            {colors.map((c) => (
              <button key={c} onClick={() => setColor(c)} className={`w-7 h-7 rounded-full transition-all ${color === c ? "ring-2 ring-offset-2 ring-accent scale-110" : "hover:scale-110"}`} style={{ background: c }} />
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded-xl border border-ink-200 dark:border-ink-700 text-sm font-medium text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors">Cancel</button>
          <button onClick={() => name.trim() && onAdd(name.trim(), emoji, color)} disabled={!name.trim()} className="px-4 py-2 rounded-xl bg-accent hover:bg-accent-dark text-white text-sm font-semibold transition-colors disabled:opacity-50">Create</button>
        </div>
      </div>
    </div>
  );
}
