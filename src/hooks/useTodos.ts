import { useMemo, useState } from "react";

export interface TodoItem {
  id: number;
  text: string;
  isActive: boolean;
}

type FilterStatus = "all" | "complete" | "incomplete";

export function useTodos() {
  const [items, setItems] = useState<TodoItem[]>([]);
  const [editId, setEditId] = useState<number | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterStatus>("all");

  const addTodo = () => {
    if (!inputValue.trim()) return;
    setItems((prev) => [
      ...prev,
      { id: Date.now(), text: inputValue.trim(), isActive: false },
    ]);
    setInputValue("");
  };

  const deleteTodo = (id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const startEdit = (id: number) => {
    const item = items.find((i) => i.id === id);
    if (!item) return;
    setEditId(id);
    setInputValue(item.text);
  };

  const confirmEdit = () => {
    setItems((prev) =>
      prev.map((i) => (i.id === editId ? { ...i, text: inputValue.trim() } : i))
    );
    setEditId(null);
    setInputValue("");
  };

  const toggleActive = (id: number) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, isActive: !i.isActive } : i))
    );
  };

  const filtered: TodoItem[] = useMemo(() => {
    return items
      .filter((item) => {
        if (filter === "complete") return item.isActive;
        if (filter === "incomplete") return !item.isActive;
        return true;
      })
      .filter((item) =>
        item.text.toLowerCase().includes(searchQuery.toLowerCase())
      );
  }, [items, filter, searchQuery]);

  return {
    items,
    filtered,
    inputValue,
    searchQuery,
    editId,
    filter,

    setFilter,
    setSearchQuery,
    setInputValue,

    addTodo,
    deleteTodo,
    startEdit,
    confirmEdit,
    toggleActive,
  };
}
