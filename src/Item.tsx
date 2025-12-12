import React from "react";
import type { Icons } from "./App";

interface ItemProps {
  isDark: boolean;
  icons: Icons;
  children: React.ReactNode;
  isActive: boolean;
  handleDelete: (e: React.MouseEvent<HTMLButtonElement>) => void;
  handleEdit: (e: React.MouseEvent<HTMLButtonElement>) => void;
  handleActive: () => void;
}

function Item({
  isDark,
  icons,
  children,
  isActive,
  handleDelete,
  handleEdit,
  handleActive,
}: ItemProps) {
  return (
    <li
      className="relative flex items-center w-full gap-5 pb-4 border-b-2 cursor-pointer border-purple"
      onClick={handleActive}
    >
      <span
        className={`flex items-center justify-center w-6 h-6 border border-purple rounded transition ${
          isActive ? "bg-purple" : ""
        }`}
      >
        {isActive && <img src={icons.marker} alt="marker" />}
      </span>

      <p
        className={`${isActive ? "text-gray-400 line-through" : ""} ${
          isDark ? "text-white" : ""
        } transition`}
      >
        {children}
      </p>

      <div className="absolute top-0 right-0 z-30 flex items-center gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleEdit(e);
          }}
          disabled={isActive}
          className="group"
        >
          <svg
            className={`transition group-hover:text-purple ${
              isDark ? "text-white" : "text-edit"
            }`}
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            fill="none"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m9 6-7 7v3h3l7-7M9 6l2-2h0l1-1s0 0 0 0l1 1 1 1 1 1s0 0 0 0l-1 1h0l-2 2M9 6l3 3"
            />
          </svg>
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            handleDelete(e);
          }}
          disabled={isActive}
          className="group"
        >
          <svg
            className={`transition group-hover:text-rubbish ${
              isDark ? "text-white" : "text-edit"
            } `}
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            fill="none"
          >
            <path stroke="currentColor" d="m4 8 1-2h8l1 2v6l-2 2H6l-2-2V8Z" />
            <path stroke="currentColor" strokeLinecap="round" d="M15 4H3" />
            <path stroke="currentColor" d="M8 2h3v2H8V2Z" />
            <path
              stroke="currentColor"
              strokeLinecap="round"
              d="M11 9v4M8 9v4"
            />
          </svg>
        </button>
      </div>
    </li>
  );
}

export default React.memo(Item);
