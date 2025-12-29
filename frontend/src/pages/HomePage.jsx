import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import RateLimitedUI from '../components/RateLimitedUI.jsx'

import api from '../lib/axios.js'
import NotesNotFound from '../components/NoteNotFound.jsx'
import NoteCard from '../components/NoteCard.jsx'
import { toast } from 'react-hot-toast';
import axios from 'axios';

const HomePage = () => {

    const [rateLimited , setRateLimited] = useState(false); 
    const [notes , setNotes] = useState([]);
    const [loading , setLoading] = useState(true);

    useEffect(() => {

        const fetchNotes = async () => {
            try {
                const response = await api.get('/notes');
                const data = await response.data;
                console.log("Fetched notes:",data);

                setNotes(data);
                setLoading(false);
                setRateLimited(false);

                }catch (error) {
                console.error('Error fetching notes:', error);
                console.log("Error status:", error);
                if ( error.response?.status === 429) {
                    setRateLimited(true);
                }else{
                    toast.error("Failed to fetch notes");
                };
            }
            };
            fetchNotes();
    },[]);




    return (
    <div className='min-h-screen'>

    <Navbar></Navbar>

    {rateLimited && <RateLimitedUI/>  }

<div className="max-w-7xl mx-auto p-4 mt-6">
        {loading && <div className="text-center text-primary py-10">Loading notes...</div>}

        {notes.length === 0 && !rateLimited && <NotesNotFound />}

        {notes.length > 0 && !rateLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} setNotes={setNotes} />
            ))}
          </div>
        )}
      </div> 
 </div>
  ) 
}

export  default HomePage;