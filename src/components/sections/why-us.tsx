/** Values or steps set side by side with dividers, deliberately without cards. */
export function WhyUs({ items }: { items: { name: string; detail: string }[] }) {
  return (
    <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <li key={item.name} className="bg-canvas py-6 sm:px-6 lg:py-2">
          <h3 className="text-h3">{item.name}</h3>
          <p className="mt-2 text-ink-muted">{item.detail}</p>
        </li>
      ))}
    </ul>
  )
}
