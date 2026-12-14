import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Тоглоомууд",
  description: "Сургуулийн дотоод вэбсайтын тоглоомууд",
};

export default function Layout({ children }: LayoutProps<"/games">) {
  return (
    <div className="min-h-screen font-sans bg-[#f6ece2] bg-linear-to-br from-[#fbf5ee] to-[#efdfd2] text-[#3f2a2e] [color-scheme:light]">
      {children}
    </div>
  );
}
