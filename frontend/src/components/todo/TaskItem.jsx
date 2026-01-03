import React from 'react';
import { Check, Trash2, GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function TaskItem({ todo, onToggle, onDelete }) {
    return (
        <div 
            className={cn(
                "group flex items-center gap-3 p-3 rounded-xl transition-all duration-200 border border-transparent hover:bg-muted/40 hover:border-border/40",
                todo.completed && "opacity-60"
            )}
        >
            {/* Custom Checkbox */}
            <button
                onClick={() => onToggle(todo.id)}
                className={cn(
                    "flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300",
                    todo.completed 
                        ? "bg-primary border-primary" 
                        : "border-muted-foreground/30 hover:border-primary/50"
                )}
            >
                <Check 
                    className={cn(
                        "w-3.5 h-3.5 text-white transition-transform duration-300",
                        todo.completed ? "scale-100" : "scale-0"
                    )} 
                />
            </button>

            {/* Content */}
            <div className="flex-1 min-w-0 flex flex-col cursor-pointer" onClick={() => onToggle(todo.id)}>
                <span 
                    className={cn(
                        "text-base font-medium truncate transition-all duration-300",
                        todo.completed ? "text-muted-foreground line-through decoration-border" : "text-foreground"
                    )}
                >
                    {todo.title}
                </span>
                {todo.category && (
                    <span className="text-xs text-muted-foreground/60 font-medium">
                        {todo.category}
                    </span>
                )}
            </div>

            {/* Actions */}
            <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                    e.stopPropagation();
                    onDelete(todo.id);
                }}
                className="opacity-0 group-hover:opacity-100 h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-all"
            >
                <Trash2 className="w-4 h-4" />
            </Button>
        </div>
    );
}
