import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const titleRef = useRef(null);
  // Load saved notes
  const [notes, setNotes] = useState(() => {
    try {
      const savedNotes = localStorage.getItem("notes");
      return savedNotes ? JSON.parse(savedNotes) : [];
    } catch {
      return [];
    }
  });

  // States
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Study");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [activeView, setActiveView] = useState("active");
  const [categoryFilter, setCategoryFilter] = useState("All");

  // Save notes automatically
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Clear form
  function clearForm() {
    setTitle("");
    setContent("");
    setCategory("Study");
    setEditId(null);
  }

  // Add or Update Note
  function addNote() {
    if (!title.trim() || !content.trim()) {
      alert("Please enter title and content!");
      return;
    }

    const existingNote = notes.find(
      note => note.id === editId
    );

    const newNote = {
      id: editId !== null ? editId : Date.now(),
      title: title.trim(),
      content: content.trim(),
      category,
      date: existingNote?.date || new Date().toLocaleString(),
      updatedAt: new Date().toLocaleString(),
      isPinned: existingNote?.isPinned || false,
      isArchived: existingNote?.isArchived || false,
      isDeleted: false
    };

    if (editId !== null) {
      setNotes(notes.map(note =>
        note.id === editId ? newNote : note
      ));
    } else {
      setNotes([...notes, newNote]);
    }

    clearForm();
  }

  // Edit Note
  function editNote(note) {
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category || "Study");
    setEditId(note.id);
    setTimeout(() => {
  titleRef.current?.focus();
}, 100);

    setActiveView("active");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // Delete Note - Move to Trash
  function deleteNote(id) {
    setNotes(notes.map(note =>
      note.id === id
        ? { ...note, isDeleted: true, isArchived: false }
        : note
    ));

    if (editId === id) {
      clearForm();
    }
  }

  // Restore from Trash
  function restoreDeletedNote(id) {
    setNotes(notes.map(note =>
      note.id === id
        ? { ...note, isDeleted: false, isArchived: false }
        : note
    ));
  }

  // Permanently Delete
  function permanentlyDelete(id) {
    const confirmDelete = window.confirm(
      "Permanently delete this note?"
    );

    if (confirmDelete) {
      setNotes(notes.filter(note => note.id !== id));
    }
  }

  // Empty Trash
  function emptyTrash() {
    if (window.confirm("Delete all notes from Trash permanently?")) {
      setNotes(notes.filter(note => !note.isDeleted));
    }
  }

  // Pin and Unpin
  function togglePin(id) {
    setNotes(notes.map(note =>
      note.id === id
        ? { ...note, isPinned: !note.isPinned }
        : note
    ));
  }

  // Archive Note
  function archiveNote(id) {
    setNotes(notes.map(note =>
      note.id === id
        ? { ...note, isArchived: true }
        : note
    ));

    if (editId === id) {
      clearForm();
    }
  }

  // Restore Archived Note
  function restoreNote(id) {
    setNotes(notes.map(note =>
      note.id === id
        ? { ...note, isArchived: false }
        : note
    ));
  }

  // All Notes Categories
  const activeNotes = notes.filter(
    note => !note.isArchived && !note.isDeleted
  );

  const archivedNotes = notes.filter(
    note => note.isArchived && !note.isDeleted
  );

  const trashedNotes = notes.filter(
    note => note.isDeleted
  );

  // Category Filter
  function filterCategory(note) {
    return (
      categoryFilter === "All" ||
      (note.category || "Study") === categoryFilter
    );
  }

  // Search Filter
  function searchNote(note) {
    const searchText = search.toLowerCase();

    return (
      note.title.toLowerCase().includes(searchText) ||
      note.content.toLowerCase().includes(searchText)
    );
  }

  // Display Notes
  let displayedNotes = [];

  if (activeView === "active") {
    displayedNotes = activeNotes
      .filter(filterCategory)
      .filter(searchNote)
      .sort((a, b) =>
        Number(b.isPinned || false) -
        Number(a.isPinned || false)
      );
  } else if (activeView === "archive") {
    displayedNotes = archivedNotes
      .filter(filterCategory)
      .filter(searchNote);
  } else {
    displayedNotes = trashedNotes
      .filter(filterCategory)
      .filter(searchNote);
  }

  // Main UI
  return (
    <div className={darkMode ? "app dark" : "app"}>

      {/* Header */}
      <header>
        <h1>NoteHub</h1>
        <p>All Your Notes in One Place.</p>

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
        </button>
      </header>

      <main>

        {/* Create Note Form */}
        <section className="note-form">

          <h2>
            {editId !== null ? "Edit Note" : "Create New Note"}
          </h2>

          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            <option value="Study">Study</option>
            <option value="Personal">Personal</option>
            <option value="Work">Work</option>
          </select>

          <input
          ref={titleRef}
            type="text"
            placeholder="Enter note title"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Write your note here..."
            value={content}
            onChange={e => setContent(e.target.value)}
          />

          <button onClick={addNote}>
            {editId !== null ? "Update Note" : "Add Note"}
          </button>

          {editId !== null && (
            <button onClick={clearForm}>
              Cancel Edit
            </button>
          )}

        </section>

        {/* Dashboard Counts */}
        <section className="notes-section">
          <h2>My Dashboard</h2>

          <p>Total Active Notes: {activeNotes.length}</p>
          <p>Archived Notes: {archivedNotes.length}</p>
          <p>Trash Notes: {trashedNotes.length}</p>
        </section>

        {/* Navigation */}
        <section className="notes-section">

          <h2>Manage Your Notes</h2>

          <div className="note-actions">

            <button onClick={() => setActiveView("active")}>
              My Notes ({activeNotes.length})
            </button>

            <button onClick={() => setActiveView("archive")}>
              Archive ({archivedNotes.length})
            </button>

            <button onClick={() => setActiveView("trash")}>
              Trash ({trashedNotes.length})
            </button>

          </div>

        </section>

        {/* Notes Display */}
        <section className="notes-section">

          <h2>
            {activeView === "active"
              ? "My Notes"
              : activeView === "archive"
              ? "Archived Notes"
              : "Trash"}
            {" "}({displayedNotes.length})
          </h2>

          {/* Search */}
          <input
            type="text"
            placeholder="Search by title or content..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Study">Study</option>
            <option value="Personal">Personal</option>
            <option value="Work">Work</option>
          </select>

          {/* Notes Grid */}
          <div className="notes-grid">

            {displayedNotes.map(note => (

              <div className="note-card" key={note.id}>

                <h3>
                  {note.isPinned && activeView === "active" ? "📌 " : ""}
                  {note.title}
                </h3>

                <small>
                  Category: {note.category || "Study"}
                </small>

                <p>{note.content}</p>

                <small>
                  Created: {note.date || "Previously created"}
                </small>

                {note.updatedAt && (
                  <small>
                    Updated: {note.updatedAt}
                  </small>
                )}

                <div className="note-actions">

                  {activeView === "active" && (
                    <>
                      <button onClick={() => editNote(note)}>
                        Edit
                      </button>

                      <button onClick={() => togglePin(note.id)}>
                        {note.isPinned ? "Unpin" : "Pin"}
                      </button>

                      <button onClick={() => archiveNote(note.id)}>
                        Archive
                      </button>

                      <button onClick={() => deleteNote(note.id)}>
                        Delete
                      </button>
                    </>
                  )}

                  {activeView === "archive" && (
                    <>
                      <button onClick={() => restoreNote(note.id)}>
                        Restore
                      </button>

                      <button onClick={() => deleteNote(note.id)}>
                        Move to Trash
                      </button>
                    </>
                  )}

                  {activeView === "trash" && (
                    <>
                      <button onClick={() => restoreDeletedNote(note.id)}>
                        Restore
                      </button>

                      <button onClick={() => permanentlyDelete(note.id)}>
                        Delete Permanently
                      </button>
                    </>
                  )}

                </div>

              </div>

            ))}

            {displayedNotes.length === 0 && (
              <p>No notes found!</p>
            )}

          </div>

          {/* Empty Trash */}
          {activeView === "trash" && trashedNotes.length > 0 && (
            <button onClick={emptyTrash}>
              Empty Trash
            </button>
          )}

        </section>

      </main>

    </div>
  );
}

export default App;
