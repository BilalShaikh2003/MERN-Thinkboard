import express from 'express';

import {
  getALLNotes,
  getNotesById,
  createNote,
  updateNote,
  deleteNote,
} from '../controllers/notesController.js';


const router = express.Router();

// router.get('/format-date', (req, res) => {
//   res.json({
//     formatted: formatDate(req.query.date)
//   });
// });

router.get('/', getALLNotes);
router.get('/:id', getNotesById);
router.post('/', createNote);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);

export default router;
