export function Footer() {
  return (
    <footer className="bg-[#20302B] py-10 text-[#B9CFCC]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center md:flex-row md:justify-between md:px-8 md:text-left">
        <p className="font-display text-lg tracking-wide text-[#F5EAD0]">
          APARTMANI DANANIĆ <span className="text-[var(--mustard)]">·</span> VODICE
        </p>
        <p className="text-label text-[0.62rem]">
          Prvička 7, 22211 Vodice, Hrvatska · +385 91 720 3959 · dananicmarijan@gmail.com
        </p>
      </div>
    </footer>
  );
}
