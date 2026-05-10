import { useState } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MOCK_NOTES, Note } from "@/mock/notes";
import { MOCK_TRIPS } from "@/mock/trips";
import { Plus, Search, Pin, Tag, Clock, X, Edit3, Save } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function NotesPage() {
  const { id } = useParams<{ id: string }>();
  const trip = MOCK_TRIPS.find(t => t.id === id);
  const initialNotes = MOCK_NOTES[id || ""] || [];
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [search, setSearch] = useState("");
  const [selectedNote, setSelectedNote] = useState<Note | null>(notes[0] || null);
  const [editMode, setEditMode] = useState(false);
  const [editContent, setEditContent] = useState({ title: "", content: "" });
  const [showNew, setShowNew] = useState(false);
  const [newNote, setNewNote] = useState({ title: "", content: "" });

  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.content.toLowerCase().includes(search.toLowerCase())
  );

  const pinned = filtered.filter(n => n.pinned);
  const unpinned = filtered.filter(n => !n.pinned);

  const handleEdit = () => {
    if (!selectedNote) return;
    setEditContent({ title: selectedNote.title, content: selectedNote.content });
    setEditMode(true);
  };

  const handleSave = () => {
    if (!selectedNote) return;
    setNotes(prev => prev.map(n => n.id === selectedNote.id ? { ...n, ...editContent, updatedAt: new Date().toISOString().split("T")[0] } : n));
    setSelectedNote(prev => prev ? { ...prev, ...editContent } : null);
    setEditMode(false);
  };

  const handleCreate = () => {
    if (!newNote.title.trim()) return;
    const created: Note = {
      id: `n-${Date.now()}`,
      title: newNote.title,
      content: newNote.content,
      tags: [],
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
      pinned: false,
    };
    setNotes(prev => [created, ...prev]);
    setSelectedNote(created);
    setShowNew(false);
    setNewNote({ title: "", content: "" });
  };

  const togglePin = (noteId: string) => {
    setNotes(prev => prev.map(n => n.id === noteId ? { ...n, pinned: !n.pinned } : n));
    if (selectedNote?.id === noteId) setSelectedNote(prev => prev ? { ...prev, pinned: !prev.pinned } : null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            {trip ? `${trip.title} — ` : ""}Notes & Journal
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">{notes.length} notes</p>
        </div>
        <Button onClick={() => setShowNew(true)} className="bg-primary hover:bg-secondary text-white" data-testid="button-new-note">
          <Plus className="w-4 h-4 mr-1.5" /> New Note
        </Button>
      </div>

      {showNew && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="bg-card border-primary/30 border">
            <CardContent className="pt-4 pb-4 space-y-3">
              <Input
                placeholder="Note title..."
                value={newNote.title}
                onChange={e => setNewNote(p => ({ ...p, title: e.target.value }))}
                className="bg-background border-border text-white font-medium"
                autoFocus
              />
              <textarea
                placeholder="Write your thoughts..."
                value={newNote.content}
                onChange={e => setNewNote(p => ({ ...p, content: e.target.value }))}
                rows={4}
                className="w-full bg-background border border-border text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
              />
              <div className="flex gap-2">
                <Button onClick={handleCreate} className="bg-primary hover:bg-secondary text-white text-sm">Save Note</Button>
                <Button variant="outline" onClick={() => setShowNew(false)} className="border-border text-muted-foreground hover:text-white text-sm">Cancel</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[600px]">
        {/* Notes list */}
        <div className="flex flex-col gap-2 overflow-hidden">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search notes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 bg-card border-border text-white"
            />
          </div>
          <div className="flex-1 overflow-y-auto space-y-1 pr-1">
            {pinned.length > 0 && (
              <>
                <p className="text-xs text-muted-foreground px-1 pt-1">Pinned</p>
                {pinned.map(note => <NoteListItem key={note.id} note={note} selected={selectedNote?.id === note.id} onClick={() => { setSelectedNote(note); setEditMode(false); }} />)}
                <p className="text-xs text-muted-foreground px-1 pt-2">Other</p>
              </>
            )}
            {unpinned.map(note => <NoteListItem key={note.id} note={note} selected={selectedNote?.id === note.id} onClick={() => { setSelectedNote(note); setEditMode(false); }} />)}
            {filtered.length === 0 && (
              <div className="py-8 text-center text-muted-foreground text-sm">No notes found</div>
            )}
          </div>
        </div>

        {/* Note viewer/editor */}
        <div className="lg:col-span-2">
          {selectedNote ? (
            <Card className="bg-card border-border h-full flex flex-col">
              <div className="p-4 border-b border-border flex items-start justify-between gap-3">
                {editMode ? (
                  <Input
                    value={editContent.title}
                    onChange={e => setEditContent(p => ({ ...p, title: e.target.value }))}
                    className="bg-background border-border text-white text-lg font-semibold flex-1"
                  />
                ) : (
                  <h2 className="text-lg font-semibold text-white flex-1">{selectedNote.title}</h2>
                )}
                <div className="flex items-center gap-1.5">
                  <button onClick={() => togglePin(selectedNote.id)} className={`p-1.5 rounded-md transition-colors ${selectedNote.pinned ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-white"}`} data-testid="button-pin-note">
                    <Pin className="w-3.5 h-3.5" />
                  </button>
                  {editMode ? (
                    <button onClick={handleSave} className="p-1.5 rounded-md text-primary hover:bg-primary/10 transition-colors" data-testid="button-save-note">
                      <Save className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button onClick={handleEdit} className="p-1.5 rounded-md text-muted-foreground hover:text-white transition-colors" data-testid="button-edit-note">
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
              <div className="px-4 pt-2 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{selectedNote.updatedAt}</span>
                {selectedNote.tags.map(tag => (
                  <span key={tag} className="flex items-center gap-1 px-1.5 py-0.5 bg-primary/10 text-primary rounded border border-primary/20">
                    <Tag className="w-2.5 h-2.5" />{tag}
                  </span>
                ))}
              </div>
              <div className="flex-1 p-4 overflow-y-auto">
                {editMode ? (
                  <textarea
                    value={editContent.content}
                    onChange={e => setEditContent(p => ({ ...p, content: e.target.value }))}
                    className="w-full h-full bg-background border border-border text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                  />
                ) : (
                  <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">{selectedNote.content}</p>
                )}
              </div>
            </Card>
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground border border-dashed border-border rounded-xl">
              Select a note to view
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function NoteListItem({ note, selected, onClick }: { note: Note; selected: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-3 rounded-lg border transition-colors ${selected ? "border-primary/50 bg-primary/5" : "border-border hover:border-primary/30 bg-card"}`}
      data-testid={`note-item-${note.id}`}
    >
      <div className="flex items-center justify-between mb-0.5">
        <span className="text-sm font-medium text-white truncate">{note.title}</span>
        {note.pinned && <Pin className="w-3 h-3 text-primary flex-shrink-0" />}
      </div>
      <p className="text-xs text-muted-foreground line-clamp-2">{note.content}</p>
      <p className="text-xs text-muted-foreground mt-1">{note.updatedAt}</p>
    </button>
  );
}
