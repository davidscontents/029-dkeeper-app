import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Note from './components/Note';
import CreateArea from './components/CreateArea';
import { dkeeper_backend } from '../../declarations/dkeeper_backend';
import { HttpAgent } from "@dfinity/agent";

function App() {
  const [notes, setNotes] = useState([]);
  
    function addNote(newNote) {
      setNotes(prevNotes => {
        dkeeper_backend.createNote(newNote.title, newNote.content);
        return [newNote, ...prevNotes];
      });
    }

    useEffect(() => {
      const fetchData = async () => {
      
        const agent = new HttpAgent({ host: "http://127.0.0.1:4943" });

        if (process.env.DFX_NETWORK !== "ic") {
          await agent.fetchRootKey().catch(err => {
            console.warn("Unable to fetch root key. Check if your local replica is running.");
            console.error(err);
          });
        }

        try {
          const notesArray = await dkeeper_backend.readNotes();
          setNotes(notesArray);
        } catch (error) {
          console.error("Error fetching notes:", error);
        }
      };
      fetchData();
    }, []);
      
    async function deleteNote(id) {
      await dkeeper_backend.deleteNote(id);
      setNotes(prevNotes => {
        return prevNotes.filter((noteItem, index) => {
          return index !== id;
        });
      });
    }

  return (
    <main>
      <div>
        <Header />
        <CreateArea onAdd={addNote} />
        {notes.map((noteItem, index) => {
          return (
            <Note
              key={index}
              id={index}
              title={noteItem.title}
              content={noteItem.content}
              onDelete={deleteNote}
            />
          );
        })}
        <Footer />
      </div>
    </main>
  );
}

export default App;
