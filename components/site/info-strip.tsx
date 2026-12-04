const items = [
  { label: "Reserve", text: "Pay half via Telebirr" },
  { label: "Pick up", text: "Pay the balance in cash" },
  { label: "Delivered", text: "Across Ethiopia" },
];

export function InfoStrip() {
  return (
    <section
      aria-label="Reservation and delivery details"
      className="mx-auto max-w-6xl px-4 pt-6 sm:px-6"
    >
      <ul className="grid gap-2 sm:grid-cols-3">
        {items.map((item) => (
          <li key={item.label} className="rounded-xl bg-sage px-4 py-3">
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-brand uppercase">
              {item.label}
            </p>
            <p className="mt-1 text-sm font-medium">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
