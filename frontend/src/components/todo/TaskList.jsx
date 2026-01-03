import React from 'react';
import TaskItem from './TaskItem';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Inbox } from "lucide-react";

export default function TaskList({ todos, onToggle, onDelete }) {
    if (todos.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-4 animate-fade-in">
                <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center">
                    <Inbox className="w-8 h-8 text-muted-foreground/50" />
                </div>
                <div>
                    <p className="text-lg font-medium text-foreground">No tasks found</p>
                    <p className="text-sm text-muted-foreground">Add a new task to get started</p>
                </div>
            </div>
        );
    }

    return (
        <ScrollArea className="h-[400px] pr-4 -mr-4">
            <div className="space-y-2 pb-2">
                {todos.map((todo, index) => (
                    <div 
                        key={todo.id} 
                        className="animate-fade-in"
                        style={{ animationDelay: `${index * 50}ms` }}
                    >
                        <TaskItem 
                            todo={todo} 
                            onToggle={onToggle} 
                            onDelete={onDelete} 
                        />
                    </div>
                ))}
            </div>
        </ScrollArea>
    );
}
