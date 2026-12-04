import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export const Faq = ({ items, defaultOpen = 0 }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="m-2.5 rounded-md bg-white p-2 shadow-[0_0_10px_rgba(0,0,0,.1)] space-y-2" data-testid="faq-section">
      {items.map(([q, a], i) => (
        <div key={i}>
          <button onClick={() => setOpen(open === i ? -1 : i)} data-testid={`faq-question-${i + 1}`}
            className="w-full flex items-start justify-between gap-3 rounded bg-[#3f51b5] px-3 py-2.5 text-left text-[15px] font-bold text-white hover:bg-[#3546a3] transition-colors">
            <span>Q. {i + 1}: {q}</span>{open === i ? <Minus size={18} className="shrink-0" /> : <Plus size={18} className="shrink-0" />}
          </button>
          {open === i && (
            <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="px-3 py-3 text-[14px] text-slate-700" data-testid={`faq-answer-${i + 1}`}>
              <b>Answer. </b>{a}
            </motion.p>
          )}
        </div>
      ))}
    </div>
  );
};
