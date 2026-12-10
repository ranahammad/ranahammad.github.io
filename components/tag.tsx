export function Tag({ children }: { children: string }) {
  return (
    <li className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-muted">
      {children}
    </li>
  );
}

export function TagList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Tag key={item}>{item}</Tag>
      ))}
    </ul>
  );
}
