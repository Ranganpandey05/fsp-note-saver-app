import React, { useEffect, useState } from 'react';
import { supabase } from '../../supabase/client';
import { Note } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';
import dayjs from 'dayjs';

const NoteList: React.FC = () => {
    const [notes, setNotes] = useState<Note[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchNotes = async () => {
            const { data: userData } = await supabase.auth.getUser();
            const user = userData?.user;
            if (user) {
                const { data, error } = await supabase
                    .from('notes')
                    .select('*')
                    .eq('user_id', user.id);

                if (error) {
                    console.error('Error fetching notes:', error);
                } else {
                    setNotes(data || []);
                }
            }
            setLoading(false);
        };
        fetchNotes();
    }, []);

    // Sort notes by closest deadline (assume note.deadline is ISO string)
    const sortedNotes = notes
        .slice()
        .sort((a, b) => {
            if (!a.deadline && !b.deadline) return 0;
            if (!a.deadline) return 1;
            if (!b.deadline) return -1;
            return dayjs(a.deadline).diff(dayjs(b.deadline));
        });

    // Show urgent notes (deadline within 2 days or marked urgent) at the top
    const now = dayjs();
    const urgentNotes = sortedNotes.filter(
        note => (note.urgency === 'high') || (note.deadline && dayjs(note.deadline).diff(now, 'day') <= 2)
    );
    const normalNotes = sortedNotes.filter(
        note => !urgentNotes.includes(note)
    );

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="note-list">
            <h2>Your Notes</h2>
            <AnimatePresence>
                {urgentNotes.map(note => (
                    <motion.div
                        key={note.id}
                        className="note-item urgent"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <h3>{note.title}</h3>
                            <span className="urgency-badge">URGENT</span>
                        </div>
                        <p>{note.content}</p>
                        <div className="note-meta">
                            {note.deadline && <span>Due: {dayjs(note.deadline).format('MMM D, YYYY HH:mm')}</span>}
                            <span>Created: {dayjs(note.created_at).format('MMM D, YYYY')}</span>
                        </div>
                    </motion.div>
                ))}
                {normalNotes.map(note => (
                    <motion.div
                        key={note.id}
                        className="note-item"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    >
                        <h3>{note.title}</h3>
                        <p>{note.content}</p>
                        <div className="note-meta">
                            {note.deadline && <span>Due: {dayjs(note.deadline).format('MMM D, YYYY HH:mm')}</span>}
                            <span>Created: {dayjs(note.created_at).format('MMM D, YYYY')}</span>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default NoteList;