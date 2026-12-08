const notesData = require("../data/notesData");

let notes = [...notesData];
let nextId = notes.length > 0 ? Math.max(...notes.map((item) => item.id)) + 1 : 1;

const getAllNotes = (req, res) => {
  res.status(200).json({
    status: "success",
    data: notes
  });
};

const getNoteById = (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find((item) => item.id === id);

  if (!note) {
    return res.status(404).json({
      status: "error",
      message: `Note dengan id ${id} tidak ditemukan`
    });
  }

  res.status(200).json({
    status: "success",
    data: note
  });
};

const createNote = (req, res) => {
  const { title, content, done = false } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      status: "error",
      message: "Field 'title' dan 'content' wajib diisi"
    });
  }

  const newNote = {
    id: nextId++,
    title: String(title).trim(),
    content: String(content).trim(),
    done: Boolean(done)
  };

  notes.push(newNote);

  res.status(201).json({
    status: "success",
    message: "Note berhasil dibuat",
    data: newNote
  });
};

const updateNote = (req, res) => {
  const id = Number(req.params.id);
  const index = notes.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      status: "error",
      message: `Note dengan id ${id} tidak ditemukan`
    });
  }

  const { title, content, done } = req.body;
  const current = notes[index];

  notes[index] = {
    ...current,
    title: title !== undefined ? String(title).trim() : current.title,
    content: content !== undefined ? String(content).trim() : current.content,
    done: done !== undefined ? Boolean(done) : current.done
  };

  res.status(200).json({
    status: "success",
    message: "Note berhasil diperbarui",
    data: notes[index]
  });
};

const deleteNote = (req, res) => {
  const id = Number(req.params.id);
  const index = notes.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      status: "error",
      message: `Note dengan id ${id} tidak ditemukan`
    });
  }

  const [deleted] = notes.splice(index, 1);

  res.status(200).json({
    status: "success",
    message: "Note berhasil dihapus",
    data: deleted
  });
};

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote
};
