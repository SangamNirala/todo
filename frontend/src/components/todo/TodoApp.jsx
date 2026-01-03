import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, CheckCircle2, Circle } from "lucide-react";
import Header from './Header';
import AddTodo from './AddTodo';
import TaskList from './TaskList';
import FilterBar from './FilterBar';
import { toast } from "sonner";

// Mock Data
const INITIAL_TODOS = [
  { id: 1, title: "Review design system", completed: true, category: "Work" },
  { id: 2, title: "Buy groceries for dinner", completed: false, category: "Personal" },
  { id: 3, title: "Schedule meeting with team", completed: false, category: "Work" },
  { id: 4, title: "Read 30 pages", completed: false, category: "Health" },
];

export default function TodoApp() {
  const [todos, setTodos] = useState(INITIAL_TODOS);
  const [filter, setFilter] = useState("all"); // all, active, completed

  const addTodo = (title) => {
    const newTodo = {
      id: Date.now(),
      title,
      completed: false,
      category: "Personal" // Default for now
    };
    setTodos([newTodo, ...todos]);
    toast.success("Task added successfully");
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
    toast.error("Task deleted");
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 md:p-8 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
        
        {/* Main Card */}
        <div className="w-full max-w-2xl mx-auto space-y-6">
            
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight text-foreground">
                        Good Morning, <span className="text-primary">Alex</span>
                    </h1>
                    <p className="text-muted-foreground mt-2 text-lg">
                        You have {activeCount} tasks remaining today.
                    </p>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground bg-white/50 dark:bg-slate-800/50 px-4 py-2 rounded-full border border-border/50 backdrop-blur-sm">
                   <CalendarDays className="w-4 h-4 text-primary" />
                   {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </div>
            </div>

            {/* Todo Container */}
            <Card className="border-none shadow-2xl shadow-primary/5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl overflow-hidden ring-1 ring-black/5 dark:ring-white/10">
                <div className="p-6 md:p-8 space-y-6">
                    
                    <AddTodo onAdd={addTodo} />
                    
                    <div className="space-y-4">
                        <FilterBar currentFilter={filter} onFilterChange={setFilter} count={todos.length} />
                        <TaskList 
                            todos={filteredTodos} 
                            onToggle={toggleTodo} 
                            onDelete={deleteTodo} 
                        />
                    </div>
                </div>
                
                {/* Footer/Stats */}
                <div className="bg-muted/30 px-6 py-3 border-t flex justify-between items-center text-xs font-medium text-muted-foreground">
                    <span>{Math.round((todos.filter(t => t.completed).length / todos.length) * 100 || 0)}% Complete</span>
                    <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-primary transition-all duration-500 ease-out"
                            style={{ width: `${(todos.filter(t => t.completed).length / todos.length) * 100 || 0}%` }}
                        />
                    </div>
                </div>
            </Card>

            <p className="text-center text-sm text-muted-foreground/60 mt-8">
                Press <kbd className="px-1.5 py-0.5 rounded border bg-background text-xs font-mono">Enter</kbd> to add a task
            </p>
        </div>
    </div>
  );
}
