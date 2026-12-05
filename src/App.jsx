<<<<<<< HEAD
import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

const CATEGORIES = ["Study", "Personal", "Work"];

function readNotes() {
  try {
    return JSON.parse(localStorage.getItem("notes")) || [];
  } catch {
    return [];
  }
}

function App() {
  const titleRef = useRef(null);
  const [notes, setNotes] = useState(readNotes);
=======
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
>>>>>>> 3b24f53f2eb9de83bc7f4c96f376a25a50638b17
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Study");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [activeView, setActiveView] = useState("active");
  const [categoryFilter, setCategoryFilter] = useState("All");

<<<<<<< HEAD
=======
  // Save notes automatically
>>>>>>> 3b24f53f2eb9de83bc7f4c96f376a25a50638b17
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

<<<<<<< HEAD
  const activeNotes = notes.filter(
    n => !n.isArchived && !n.isDeleted
  );
  const archivedNotes = notes.filter(
    n => n.isArchived && !n.isDeleted
  );
  const trashedNotes = notes.filter(n => n.isDeleted);

  const displayedNotes = useMemo(() => {
    const source =
      activeView === "active" ? activeNotes :
      activeView === "archive" ? archivedNotes :
      trashedNotes;

    return source
      .filter(n =>
        categoryFilter === "All" ||
        (n.category || "Study") === categoryFilter
      )
      .filter(n => {
        const q = search.trim().toLowerCase();
        return !q ||
          (n.title || "").toLowerCase().includes(q) ||
          (n.content || "").toLowerCase().includes(q);
      })
      .sort((a, b) =>
        activeView === "active"
          ? Number(Boolean(b.isPinned)) -
            Number(Boolean(a.isPinned))
          : 0
      );
  }, [
    activeView, activeNotes, archivedNotes,
    trashedNotes, categoryFilter, search
  ]);

=======
  // Clear form
>>>>>>> 3b24f53f2eb9de83bc7f4c96f376a25a50638b17
  function clearForm() {
    setTitle("");
    setContent("");
    setCategory("Study");
    setEditId(null);
  }

<<<<<<< HEAD
  function addNote() {
    if (!title.trim() || !content.trim()) {
      alert("Please enter both a title and note content.");
      return;
    }

    const existing = notes.find(n => n.id === editId);
    const now = new Date().toLocaleString();

    const updatedNote = {
=======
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
>>>>>>> 3b24f53f2eb9de83bc7f4c96f376a25a50638b17
      id: editId !== null ? editId : Date.now(),
      title: title.trim(),
      content: content.trim(),
      category,
<<<<<<< HEAD
      date: existing?.date || now,
      updatedAt: now,
      isPinned: existing?.isPinned || false,
      isArchived: existing?.isArchived || false,
      isDeleted: false
    };

    setNotes(current =>
      editId !== null
        ? current.map(n => n.id === editId ? updatedNote : n)
        : [...current, updatedNote]
    );

    clearForm();
    setActiveView("active");
  }

=======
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
>>>>>>> 3b24f53f2eb9de83bc7f4c96f376a25a50638b17
  function editNote(note) {
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category || "Study");
    setEditId(note.id);
<<<<<<< HEAD
    setActiveView("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => titleRef.current?.focus(), 100);
  }

  function deleteNote(id) {
    setNotes(current => current.map(n =>
      n.id === id
        ? { ...n, isDeleted: true, isArchived: false }
        : n
    ));
    if (editId === id) clearForm();
  }

  function restoreDeletedNote(id) {
    setNotes(current => current.map(n =>
      n.id === id
        ? { ...n, isDeleted: false, isArchived: false }
        : n
    ));
  }

  function permanentlyDelete(id) {
    if (confirm("Permanently delete this note?")) {
      setNotes(current => current.filter(n => n.id !== id));
    }
  }

  function emptyTrash() {
    if (confirm("Delete all notes from Trash permanently?")) {
      setNotes(current => current.filter(n => !n.isDeleted));
    }
  }

  function togglePin(id) {
    setNotes(current => current.map(n =>
      n.id === id ? { ...n, isPinned: !n.isPinned } : n
    ));
  }

  function archiveNote(id) {
    setNotes(current => current.map(n =>
      n.id === id ? { ...n, isArchived: true } : n
    ));
    if (editId === id) clearForm();
  }

  function restoreNote(id) {
    setNotes(current => current.map(n =>
      n.id === id ? { ...n, isArchived: false } : n
    ));
  }

  return (
    <div className={`app-shell ${darkMode ? "theme-dark" : "theme-light"}`}>

      <aside className="sidebar">
        <a className="brand" href="#" onClick={e => {
          e.preventDefault();
          setActiveView("active");
        }}>
          <span className="brand-mark">N</span>
          <span className="brand-copy">
            <strong>NoteHub</strong>
            <small>YOUR THOUGHT SPACE</small>
          </span>
        </a>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="side-nav">
          <button
            className={activeView === "active" ? "nav-item selected" : "nav-item"}
            onClick={() => setActiveView("active")}
          >
            <span className="nav-icon">▤</span>
            My Notes <b>{activeNotes.length}</b>
          </button>

          <button
            className={activeView === "archive" ? "nav-item selected" : "nav-item"}
            onClick={() => setActiveView("archive")}
          >
            <span className="nav-icon">▣</span>
            Archive <b>{archivedNotes.length}</b>
          </button>

          <button
            className={activeView === "trash" ? "nav-item selected" : "nav-item"}
            onClick={() => setActiveView("trash")}
          >
            <span className="nav-icon">⌫</span>
            Trash <b>{trashedNotes.length}</b>
          </button>
        </nav>

        <div className="sidebar-label category-label">CATEGORIES</div>

        <div className="category-list">
          <button
            onClick={() => {
              setCategoryFilter("All");
              setActiveView("active");
            }}
            className={categoryFilter === "All" ? "category-link chosen" : "category-link"}
          >
            <i className="category-dot all-dot" />
            All categories
          </button>

          {CATEGORIES.map(item => (
            <button
              key={item}
              onClick={() => {
                setCategoryFilter(item);
                setActiveView("active");
              }}
              className={categoryFilter === item ? "category-link chosen" : "category-link"}
            >
              <i className={`category-dot ${item.toLowerCase()}-dot`} />
              {item}
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <span>✦</span>
            <strong>A little space for every idea.</strong>
            <small>Keep your thoughts clear and organized.</small>
          </div>

          <button
            className="theme-toggle"
            onClick={() => setDarkMode(v => !v)}
          >
            <span>{darkMode ? "☀" : "☾"}</span>
            {darkMode ? "Switch to light mode" : "Switch to dark mode"}
          </button>

          <div className="profile-mini">
            <span className="avatar">A</span>
            <span>
              <strong>My Workspace</strong>
              <small>Personal space</small>
            </span>
            <span className="profile-more">•••</span>
          </div>
        </div>
      </aside>

      <main className="main-area">

        <header className="topbar">
          <div>
            <span className="eyebrow">YOUR PERSONAL WORKSPACE</span>
            <h1>Make room for ideas<span>.</span></h1>
          </div>
          <div className="topbar-right">
            <span className="today-label">
              {new Date().toLocaleDateString(undefined, {
                weekday: "short",
                month: "short",
                day: "numeric"
              })}
            </span>
            <span className="top-avatar">A</span>
          </div>
        </header>

        <section className="welcome-row">
          <div>
            <p className="welcome-kicker">HELLO THERE ✨</p>
            <h2>Good ideas deserve a home.</h2>
            <p className="welcome-subtitle">
              Capture a thought, organize your day, and keep moving forward.
            </p>
          </div>
          <div className="welcome-art" aria-hidden="true">
            <span className="art-sun">✳</span>
            <span className="art-note art-note-one">
              ideas<br />start here
            </span>
            <span className="art-note art-note-two">✦</span>
          </div>
        </section>

        <section className="stats-grid">
          <article className="stat-card stat-purple">
            <span className="stat-icon">▤</span>
            <span className="stat-label">ACTIVE NOTES</span>
            <strong>{activeNotes.length}</strong>
            <small>Ready when you are</small>
          </article>

          <article className="stat-card stat-peach">
            <span className="stat-icon">▣</span>
            <span className="stat-label">ARCHIVED</span>
            <strong>{archivedNotes.length}</strong>
            <small>Safely tucked away</small>
          </article>

          <article className="stat-card stat-green">
            <span className="stat-icon">⌫</span>
            <span className="stat-label">IN THE TRASH</span>
            <strong>{trashedNotes.length}</strong>
            <small>Restore anytime</small>
          </article>
        </section>

        <section className="editor-panel">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                {editId !== null ? "MAKE A CHANGE" : "GET IT OUT OF YOUR HEAD"}
              </span>
              <h2>{editId !== null ? "Edit your note" : "Create a new note"}</h2>
            </div>
            <span className="editor-sparkle">✦</span>
          </div>

          <div className="editor-fields">
            <div className="field-row">
              <label className="field-label" htmlFor="note-category">
                CATEGORY
              </label>
              <select
                id="note-category"
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                {CATEGORIES.map(item => (
                  <option value={item} key={item}>{item}</option>
                ))}
              </select>
            </div>

            <input
              ref={titleRef}
              className="title-input"
              type="text"
              placeholder="Give your note a title..."
              value={title}
              onChange={e => setTitle(e.target.value)}
              aria-label="Note title"
            />

            <textarea
              className="content-input"
              placeholder="Start writing your thoughts here..."
              value={content}
              onChange={e => setContent(e.target.value)}
              aria-label="Note content"
            />
          </div>

          <div className="editor-footer">
            <span className="editor-hint">
              ✧ Your notes are saved automatically on this device.
            </span>
            <div className="editor-buttons">
              {editId !== null && (
                <button className="btn-quiet" onClick={clearForm}>
                  Cancel
                </button>
              )}
              <button className="btn-primary" onClick={addNote}>
                {editId !== null ? "Save changes" : "＋ Add note"}
              </button>
            </div>
          </div>
        </section>

        <section className="notes-area">
          <div className="notes-heading">
            <div>
              <span className="eyebrow">YOUR COLLECTION</span>
              <h2>
                {activeView === "active" ? "Your notes" :
                  activeView === "archive" ? "Archived notes" :
                  "Recently deleted"}
                <span className="heading-count">{displayedNotes.length}</span>
              </h2>
            </div>

            {activeView === "trash" && trashedNotes.length > 0 && (
              <button className="empty-trash" onClick={emptyTrash}>
                Empty trash
              </button>
            )}
          </div>

          <div className="toolbar">
            <label className="search-box">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search your notes..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <kbd>⌘ K</kbd>
            </label>

            <select
              className="filter-select"
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value)}
              aria-label="Filter by category"
            >
              <option value="All">All categories</option>
              {CATEGORIES.map(item => (
                <option value={item} key={item}>{item}</option>
              ))}
            </select>
          </div>

          {displayedNotes.length > 0 ? (
            <div className="notes-grid">
              {displayedNotes.map(note => (
                <article
                  className={`note-card note-${(note.category || "Study").toLowerCase()}`}
                  key={note.id}
                >
                  <div className="note-card-top">
                    <span className="note-category">
                      <i className={`category-dot ${(note.category || "Study").toLowerCase()}-dot`} />
                      {note.category || "Study"}
                    </span>
                    {note.isPinned && activeView === "active" && (
                      <span className="pinned-label">✦ PINNED</span>
                    )}
                  </div>

                  <h3>{note.title}</h3>
                  <p className="note-content">{note.content}</p>

                  <div className="note-meta">
                    <span>Created {note.date || "Previously"}</span>
                    {note.updatedAt && <span>Updated {note.updatedAt}</span>}
                  </div>

                  <div className="card-actions">
                    {activeView === "active" && (
                      <>
                        <button onClick={() => editNote(note)}>Edit</button>
                        <button onClick={() => togglePin(note.id)}>
                          {note.isPinned ? "Unpin" : "Pin"}
                        </button>
                        <button onClick={() => archiveNote(note.id)}>Archive</button>
                        <button className="action-danger" onClick={() => deleteNote(note.id)}>
                          Delete
                        </button>
                      </>
                    )}

                    {activeView === "archive" && (
                      <>
                        <button onClick={() => restoreNote(note.id)}>Restore</button>
                        <button className="action-danger" onClick={() => deleteNote(note.id)}>
                          Move to trash
                        </button>
                      </>
                    )}

                    {activeView === "trash" && (
                      <>
                        <button onClick={() => restoreDeletedNote(note.id)}>Restore</button>
                        <button className="action-danger" onClick={() => permanentlyDelete(note.id)}>
                          Delete permanently
                        </button>
                      </>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-icon">
                {activeView === "trash" ? "⌫" :
                  activeView === "archive" ? "▣" : "✧"}
              </span>
              <h3>
                {search ? "No matching notes" :
                  activeView === "trash" ? "Your trash is empty" :
                  activeView === "archive" ? "Nothing archived yet" :
                  "Your page is waiting for an idea"}
              </h3>
              <p>
                {search
                  ? "Try another keyword or change the category filter."
                  : activeView === "active"
                    ? "Create your first note above and it will show up here."
                    : "Notes you move here will appear in this space."}
              </p>
            </div>
          )}
        </section>

        <footer className="page-footer">
          <span>NoteHub</span>
          <span>Made for thoughts worth keeping <b>✦</b></span>
        </footer>

      </main>
=======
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

>>>>>>> 3b24f53f2eb9de83bc7f4c96f376a25a50638b17
    </div>
  );
}

<<<<<<< HEAD
export default App;
=======
export default App;
>>>>>>> 3b24f53f2eb9de83bc7f4c96f376a25a50638b17
