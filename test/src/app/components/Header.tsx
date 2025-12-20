interface HeaderProps {
  children: React.ReactNode;
}

export function Header({ children }: HeaderProps) {
  return (
    <div className="metallic-header-wrapper relative">
      <header className="metallic-header relative p-6 rounded-2xl">
        <div className="relative z-10 text-white">
          {children}
        </div>
      </header>
    </div>
  );
}
