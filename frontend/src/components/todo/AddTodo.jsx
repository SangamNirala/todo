import React, { useState } from 'react';
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AddTodo({ onAdd }) {
    const [title, setTitle] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd(title);
        setTitle("");
    };

    return (
        <form onSubmit={handleSubmit} className="relative group">
            <div className="relative flex items-center">
                <Input 
                    type="text" 
                    placeholder="What needs to be done?" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="pr-14 h-14 text-lg bg-background/50 border-muted-foreground/20 focus-visible:ring-primary/20 focus-visible:border-primary transition-all rounded-2xl shadow-sm pl-6"
                />
                <Button 
                    size="icon" 
                    type="submit"
                    disabled={!title.trim()}
                    className="absolute right-2 top-2 h-10 w-10 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:shadow-none"
                >
                    <Plus className="w-5 h-5" />
                </Button>
            </div>
        </form>
    );
}
