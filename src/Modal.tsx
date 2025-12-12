import React from "react";

interface ModalProps {
  inputValue: string;
  isDark: boolean;
  showModal: () => void;
  editId: number | null;
  handleSubmit: () => void;
  handleAdd: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function Modal({
  inputValue,
  isDark,
  showModal,
  editId,
  handleSubmit,
  handleAdd,
}: ModalProps) {
  const isEditing = editId !== null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/30"
        onClick={showModal}
      />

      <div
        className="fixed z-50 px-8 py-4 mx-auto my-auto -translate-x-1/2 -translate-y-1/2 bg-white w-500w top-2/4 left-2/4 rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-6">
          <p className="text-3xl text-center">
            {isEditing ? "Edit Note" : "New Note"}
          </p>

          <input
            className={`w-full py-1 pl-3 pr-3 border ${
              isDark ? "border-black text-black" : "border-indigo-600"
            } rounded-md bg-transparent`}
            type="text"
            value={inputValue}
            onChange={handleAdd}
            placeholder="Input your note..."
          />

          <div className="flex items-center justify-between gap-1">
            <button
              className="text-xl font-medium text-center bg-transparent border text-purple border-purple py-2.5 px-5 rounded hover:bg-purple hover:text-white transition"
              onClick={showModal}
            >
              Cancel
            </button>

            <button
              onClick={handleSubmit}
              className="text-xl font-medium text-center text-white py-2.5 bg-purple px-5 rounded border border-transparent hover:bg-white hover:text-purple hover:border hover:border-purple transition"
            >
              {isEditing ? "Save Changes" : "Apply"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default React.memo(Modal);
