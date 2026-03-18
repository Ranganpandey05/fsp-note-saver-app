import React, { useEffect, useState } from 'react';
import NoteList from '../components/Notes/NoteList';
import NoteForm from '../components/Notes/NoteForm';
import { supabase } from '../supabase/client';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

const Home: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const getUser = async () => {
            const { data, error } = await supabase.auth.getUser();
            setUser(data?.user || null);
            setLoading(false);
        };
        getUser();
        // Listen for auth changes
        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user || null);
        });
        return () => {
            listener?.subscription.unsubscribe();
        };
    }, []);

    if (loading) return <div>Loading...</div>;

    if (!user) {
        return (
            <div style={{textAlign: 'center', marginTop: '3em'}}>
                <h1>Welcome to Note Saver</h1>
                <p>Please <a href="/login">login</a> or <a href="/register">register</a> to continue.</p>
            </div>
        );
    }

    return (
        <div>
            <h1>Your Notes</h1>
            <NoteForm note={undefined} onSave={() => {}} />
            <NoteList />
        </div>
    );
};

export default Home;