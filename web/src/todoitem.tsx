import type { Todo } from "./App";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "./main";

export const TodoItem = ({ todo }: { todo: Todo }) => {
  const { mutate } = useMutation({
    mutationFn: (todo: Todo) => {
      return fetch(`/api/todos/${todo.id}/toggle`, {
        method: "POST",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  return (
    <li className="py-2" key={todo.id}>
      <div className="flex items-center gap-2">
        <input
          className="border-2 border-amber-400 rounded-md p-2"
          type="checkbox"
          checked={todo.completed}
          onChange={() => mutate(todo)}
        />
        {todo.title}
      </div>
    </li>
  );
};
