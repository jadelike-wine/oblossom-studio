export function TechChip({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-bg-alt px-2.5 py-1 text-[11px] font-medium tracking-wide text-mute">
      {label}
    </span>
  );
}
