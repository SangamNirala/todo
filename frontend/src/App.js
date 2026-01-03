import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import TodoApp from "@/components/todo/TodoApp";
import ChatBot from "@/components/chat/ChatBot";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TodoApp />} />
        </Routes>
      </BrowserRouter>
      <ChatBot />
      <Toaster position="bottom-center" />
    </div>
  );
}

export default App;
