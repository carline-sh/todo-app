import { useQuery } from "@tanstack/react-query";
import { Composer } from "./composer";
import { TodoItem } from "./todoitem";

export type Todo = {
  id: string;
  title: string;
  completed: boolean;
};

export function App() {
  const {
    data: todos,
    refetch,
    isPending,
  } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  return (
    <div className="bg-gray-700 h-screen">
      <div className="flex justify-center items-center h-screen">
        <div className="text-2xl flex-col gap-2 bg-amber-300 p-4 rounded-md justify-center items-center flex">
          <div className="font-bold">Your Todos:</div>
          <div className="p-2">
            <Composer />
            {isPending && <div className="text-amber-400">Loading...</div>}
            <ul className="px-2 py-6">
              {todos?.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
              ))}
            </ul>
            <button
              className="bg-amber-400 border border-amber-500 rounded-md p-2"
              onClick={() => refetch()}
            >
              Refresh
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const getTodos = async () => {
  const response = await fetch("http://localhost:5173/api/todos");
  return (await response.json()) as Todo[];
};
