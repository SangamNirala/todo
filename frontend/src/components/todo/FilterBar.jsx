import React from 'react';
import { cn } from "@/lib/utils";

export default function FilterBar({ currentFilter, onFilterChange }) {
    const filters = [
        { id: 'all', label: 'All' },
        { id: 'active', label: 'Active' },
        { id: 'completed', label: 'Completed' }
    ];

    return (
        <div className="flex items-center gap-1 p-1 bg-muted/30 rounded-lg w-fit">
            {filters.map(filter => (
                <button
                    key={filter.id}
                    onClick={() => onFilterChange(filter.id)}
                    className={cn(
                        "px-4 py-1.5 text-sm font-medium rounded-md transition-all duration-200",
                        currentFilter === filter.id 
                            ? "bg-white dark:bg-slate-800 text-primary shadow-sm" 
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    )}
                >
                    {filter.label}
                </button>
            ))}
        </div>
    );
}
