import { useMutation } from "@tanstack/react-query";
import type { Todo } from "./App";
import { queryClient } from "./main";
import { useState } from "react";

export const Composer = () => {
  const { mutate } = useMutation({
    mutationFn: (todo: Todo) => {
      return fetch("/api/todos", {
        method: "POST",
        body: JSON.stringify(todo),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const [title, setTitle] = useState("");

  const onSubmit = () => {
    mutate({
      id: crypto.randomUUID(),
      title: title,
      completed: false,
    });
    setTitle("");
  };

  return (
    <div>
      <input
        className="border-2 border-amber-400 rounded-md p-2 active:outline-none focus:outline-none"
        type="text"
        placeholder="Add a new todo"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button
        className="bg-amber-400 border border-amber-500 rounded-md p-2 ml-2"
        onClick={onSubmit}
      >
        Add
      </button>
    </div>
  );
};
