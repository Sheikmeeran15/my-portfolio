import { useEffect, useState } from "react";

export const Loader = ({ onDone }: { onDone: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(id);
          setTimeout(onDone, 400);
          return 100;
        }
        return p + 4;
      });
    }, 40);
    return () => clearInterval(id);
  }, [onDone]);

  return (
    <div className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-background">
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-full border-4 border-muted" />
        <div className="absolute inset-0 w-24 h-24 rounded-full border-4 border-transparent border-t-primary border-r-secondary animate-spin" />
        <div className="absolute inset-2 rounded-full bg-gradient-primary opacity-30 blur-xl animate-pulse-glow" />
      </div>
      <h2 className="text-2xl font-bold text-gradient mb-4">SHEIK MEERAN</h2>
      <div className="w-64 h-1 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-primary transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-muted-foreground text-xs mt-3 tracking-widest">{progress}%</p>
    </div>
  );
};
