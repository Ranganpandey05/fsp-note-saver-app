import React, { useState } from 'react';
import { supabase } from '../../supabase/client';
import { motion } from 'framer-motion';
import { Note } from '../../types';

interface NoteFormProps {
    note?: Note;
    onSave?: (data: any) => void;
}

const NoteForm: React.FC<NoteFormProps> = ({ note, onSave }) => {
    const [title, setTitle] = useState(note ? note.title : '');
    const [content, setContent] = useState(note ? note.content : '');
    const [deadline, setDeadline] = useState(note ? note.deadline || '' : '');
    const [urgency, setUrgency] = useState(note ? note.urgency || 'normal' : 'normal');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!title || !content) return;

        // Get current user
        const { data: userData } = await supabase.auth.getUser();
        const user = userData?.user;
        if (!user) {
            alert('You must be logged in to save notes.');
            return;
        }

        const { data, error } = await supabase
            .from('notes')
            .upsert({
                id: note ? note.id : undefined,
                user_id: user.id,
                title,
                content,
                deadline: deadline || null,
                urgency,
            });

        if (error) {
            console.error('Error saving note:', error);
        } else {
            onSave && onSave(data);
            setTitle('');
            setContent('');
            setDeadline('');
            setUrgency('normal');
        }
    };

    return (
        <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <textarea
                placeholder="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
            />
            <input
                type="datetime-local"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                placeholder="Deadline (optional)"
            />
            <select value={urgency} onChange={e => setUrgency(e.target.value)}>
                <option value="normal">Normal</option>
                <option value="high">Urgent</option>
            </select>
            <button type="submit">{note ? 'Update Note' : 'Save Note'}</button>
        </motion.form>
    );
};

export default NoteForm;