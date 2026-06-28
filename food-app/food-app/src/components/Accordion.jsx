import { useState } from "react";
import MenuCard from "./MenuCard";

const Accordion = ({ title, items }) => {
  const [open, setOpen] = useState(true);

  return (
    <div className="bg-white rounded-xl shadow-sm mb-4 overflow-hidden">
      <button
        className="w-full flex justify-between items-center px-5 py-4 hover:bg-gray-50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <h3 className="font-bold text-gray-800 text-base">
          {title} ({items.length})
        </h3>
        <img
          src="/images/down-arrow.svg"
          alt="toggle"
          className={`w-5 h-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          onError={(e) => {
            e.target.style.display = "none";
            e.target.parentElement.insertAdjacentHTML("beforeend", `<span class="text-gray-500">${open ? "▲" : "▼"}</span>`);
          }}
        />
      </button>

      {open && (
        <div className="px-5 pb-3">
          {items.map((item, idx) => (
            <MenuCard key={item.id + "-" + idx} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Accordion;
