/** "HOW WE WORK WITH YOU" style label with a 1px Pale Blue rule to the right edge. */
export function SectionLabel({ children, id }: { children: string; id?: string }) {
  return (
    <div className="flex items-center gap-4">
      <h2 id={id} className="label shrink-0">
        {children}
      </h2>
      <span className="h-px flex-1 bg-pale" aria-hidden="true" />
    </div>
  );
}
