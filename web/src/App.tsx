function App() {
  return (
    <div className="bg-gray-700 h-screen">
      <div className="flex justify-center items-center h-screen">
        <div className="text-2xl flex-col gap-2 bg-amber-300 p-4 rounded-md justify-center items-center flex">
          <div className="font-bold">Your Todos:</div>
          <div className="p-2">
            <input
              className="border-2 border-amber-400 rounded-md p-2 active:outline-none focus:outline-none"
              type="text"
              placeholder="Add a new todo"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
