import React, { useState, useEffect } from 'react'

function App() {
  // --- 1. Load Data from LocalStorage (Initial State) ---
  // Pehle check karega ki storage mein 'myTodos' hai ya nahi
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("myTodos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [task, setTask] = useState("");
  const [category, setCategory] = useState("Work");
  const [date, setDate] = useState("");

  // --- 2. Save Data to LocalStorage (Whenever todos change) ---
  useEffect(() => {
    localStorage.setItem("myTodos", JSON.stringify(todos));
  }, [todos]); // Ye tabhi chalega jab 'todos' state update hogi

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: task,
      category: category,
      date: date || "No Date",
      isCompleted: false
    };

    setTodos([...todos, newTodo]);
    setTask("");
    setDate("");
  };

  // --- 3. Delete Function (Zaroori hai cleanup ke liye) ---
  const deleteTodo = (id) => {
    const updatedTodos = todos.filter(todo => todo.id !== id);
    setTodos(updatedTodos);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 border border-gray-100">
        
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Pro Todo (Session Saved)
        </h2>

        {/* Input Form */}
        <form onSubmit={handleAddTodo} className="space-y-3 mb-8">
          <input 
            type="text" 
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="What's the plan?"
            className="w-full p-4 bg-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
          
          <div className="flex gap-2">
            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              className="flex-1 p-3 bg-gray-100 rounded-xl outline-none text-sm font-medium"
            >
              <option value="Work">💼 Work</option>
              <option value="Personal">🏠 Personal</option>
              <option value="Study">📚 Study</option>
            </select>
            
            <input 
              type="date" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="flex-1 p-3 bg-gray-100 rounded-xl outline-none text-sm"
            />
          </div>

          <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 active:scale-95 transition-all">
            Add Task
          </button>
        </form>

        {/* List Section */}
        <div className="space-y-4">
          {todos.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 border rounded-2xl hover:bg-indigo-50/30 transition-all">
              <div className="flex gap-3 items-center">
                 <div className="w-1.5 h-8 bg-indigo-500 rounded-full"></div>
                 <div>
                    <h3 className="font-semibold text-gray-700">{item.text}</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">
                       {item.category} • {item.date}
                    </p>
                 </div>
              </div>
              
              <button 
                onClick={() => deleteTodo(item.id)}
                className="text-gray-400 hover:text-red-500 p-2 transition-colors"
              >
                🗑️
              </button>
            </div>
          ))}
          
          {todos.length === 0 && (
            <p className="text-center text-gray-400 text-sm italic">Koi task nahi hai!</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default App