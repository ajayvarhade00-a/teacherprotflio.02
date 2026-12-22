import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#172B4D] text-white border border-[#172B4D] shadow-md hover:bg-[#10203B] hover:border-[#C6A15B] transition-all duration-200 flex items-center justify-center cursor-pointer"
    >
      <ArrowUp className="w-4 h-4" strokeWidth={1.75} />
    </button>
  );
}
