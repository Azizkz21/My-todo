import React from "react";
import type { Icons } from "./App";

interface FormProps {
  isDark: boolean;
  icons: Icons;
  handleDark: () => void;
  searchQuery: string;
  handleSearch: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSort: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  selectValue: string;
}

function Form({
  isDark,
  icons,
  handleDark,
  searchQuery,
  handleSearch,
  handleSort,
  selectValue,
}: FormProps) {
  return (
    <div className="flex items-center w-full gap-4 mb-8">
      <form className="flex items-center w-full gap-4">
        <label className="relative w-full" htmlFor="search">
          <input
            className={`w-full py-1 pl-3 pr-16 border ${
              isDark ? "border-white text-white" : "border-purple"
            } rounded-md bg-transparent`}
            type="text"
            id="search"
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search note..."
          />

          <svg
            className={`absolute right-3.5 top-1/2 translate-y-[-50%] ${
              isDark ? "fill-white" : "fill-[#6C63FF]"
            }`}
            xmlns="http://www.w3.org/2000/svg"
            width="21"
            height="21"
            fill="none"
          >
            <path d="m21 20-5-5a9 9 0 1 0-1 1l5 5a1 1 0 0 0 1 0 1 1 0 0 0 0-1ZM9 16A7 7 0 1 1 9 1a7 7 0 0 1 0 15Z" />
          </svg>
        </label>

        <select
          className="py-2 rounded-md bg-purple px-2.5 text-white hover:bg-purple_2 transition"
          value={selectValue}
          onChange={handleSort}
        >
          <option value="all">All</option>
          <option value="complete">Complete</option>
          <option value="incomplete">Incomplete</option>
        </select>
      </form>

      <button
        onClick={handleDark}
        className="flex items-center justify-center px-2 py-2 transition rounded-md bg-purple hover:bg-purple_2"
      >
        <img src={isDark ? icons.sun : icons.dark} alt="theme" />
      </button>
    </div>
  );
}

export default React.memo(Form);
