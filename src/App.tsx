import React, { useState } from "react";
import { useTodos } from "./hooks/useTodos";
import Form from "./Form";
import Item from "./Item";
import Modal from "./Modal";
import { icons } from "./icons";

function App() {
  const [isModal, setIsModal] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const {
    filtered,
    inputValue,
    searchQuery,
    filter,
    editId,

    setInputValue,
    setSearchQuery,
    setFilter,

    addTodo,
    deleteTodo,
    toggleActive,
    startEdit,
    confirmEdit,
  } = useTodos();

  function handleDark() {
    setIsDark((prev) => !prev);
  }

  function openModal() {
    setIsModal(true);
  }

  function closeModal() {
    setIsModal(false);
  }

  function handleSubmit() {
    if (editId !== null) {
      confirmEdit();
    } else {
      addTodo();
    }
    closeModal();
  }

  return (
    <main className={`${isDark ? "bg-black" : "bg-white"} h-full`}>
      <section className="py-3">
        <div className="container mx-auto">
          <div className="max-w-3xl pt-8 mx-auto">
            <h1
              className={`text-4xl mb-5 ${
                isDark ? "text-white" : "text-black"
              }`}
            >
              TODO LIST
            </h1>

            <Form
              isDark={isDark}
              icons={icons}
              handleDark={handleDark}
              searchQuery={searchQuery}
              handleSearch={(e) => setSearchQuery(e.target.value)}
              handleSort={(e) => setFilter(e.target.value as any)}
              selectValue={filter}
            />

            <ul className="flex flex-col items-center gap-4 mb-8">
              {filtered.length ? (
                filtered.map((item) => (
                  <Item
                    key={item.id}
                    isDark={isDark}
                    icons={icons}
                    isActive={item.isActive}
                    handleDelete={() => deleteTodo(item.id)}
                    handleEdit={() => {
                      startEdit(item.id);
                      openModal();
                    }}
                    handleActive={() => toggleActive(item.id)}
                  >
                    {item.text}
                  </Item>
                ))
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <img
                    src={icons.empty}
                    width={227}
                    height={174}
                    loading="lazy"
                  />
                  <p
                    className={`text-2xl ${
                      isDark ? "text-white" : "text-black"
                    }`}
                  >
                    Empty...
                  </p>
                </div>
              )}
            </ul>

            <button
              onClick={openModal}
              className="flex items-center justify-center mt-auto ml-auto rounded-full bg-purple hover:bg-purple_2 w-50w h-50h"
            >
              <img src={icons.plus} alt="plus" />
            </button>

            {isModal && (
              <Modal
                showModal={closeModal}
                inputValue={inputValue}
                isDark={isDark}
                editId={editId}
                handleSubmit={handleSubmit}
                handleAdd={(e) => setInputValue(e.target.value)}
              />
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
