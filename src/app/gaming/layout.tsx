export default function GamingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#0A0A0C] min-h-screen text-white font-inter selection:bg-[var(--color-alienware-cyan)] selection:text-black">
      {children}
    </div>
  );
}
