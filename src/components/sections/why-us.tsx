/** Values or steps set side by side with dividers, deliberately without cards. */
export function WhyUs({ items }: { items: { name: string; detail: string }[] }) {
  return (
    <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-0">
      {items.map((item) => (
        <li
          key={item.name}
          className="border-t border-line py-6 lg:border-t-0 lg:border-l lg:px-6 lg:py-2 lg:first:border-l-0 lg:first:pl-0"
        >
          <h3 className="text-h3">{item.name}</h3>
          <p className="mt-2 text-ink-muted">{item.detail}</p>
        </li>
      ))}
    </ul>
  )
}
