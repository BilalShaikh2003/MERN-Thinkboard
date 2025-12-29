import Note from '../models/Note.js';


export async function getALLNotes(req, res) {
  try {
    const notes = await Note.find().sort({ timestamp: -1 });
    res.status(200).json(notes);
  } catch (error) {
    console.error(error , 'Error in getAllNotes');
    res.status(500).json({ message: 'Server error' });
  }
}


export async function getNotesById(req, res) {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return  res.status(404).json({ message: 'Note not found' });
    }
    res.status(200).json(note);
  } catch (error) {
    console.error(error , 'Error in getNotesById');
    res.status(500).json({ message: 'Server error' });
  }
}


export async function createNote(req, res) {
  try {
    const { title, content } = req.body;

    const note = new Note({ title : title, content : content });

    const saveNote = await note.save();
    res.status(201).json(saveNote);
    
  } catch (error) {

    console.error(error , 'Error in createNote');
    res.status(500).json({ message: 'Server error' });
  }
}



export async function updateNote(req, res) {

  try {
    const { title, content } = req.body;

    const updatedNote = await Note.findByIdAndUpdate({ title, content }, { new: true });

    if (!updatedNote) {
      return res.status(404).json({ message: 'Note not found' });
    }
    res.status(200).json(updatedNote);
  } catch (error) {
    console.error(error , 'Error in updateNote');
    res.status(500).json({ message: 'Server error' });
  }
}



export async function deleteNote(req, res) {
  try {
    const deleteNote = await Note.findByIdAndDelete(req.params.id);

    if (!deleteNote) {
      return res.status(404).json({ message: 'Note not found' });
    }
    res.status(200).json({ message: 'Note deleted successfully' });
  } catch (error) {
    console.error(error , 'Error in deleteNote');
    res.status(500).json({ message: 'Server error' });
  }
}

