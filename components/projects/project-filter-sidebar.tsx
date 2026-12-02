const fieldClass = "min-h-11 w-full border border-white/18 bg-carbon px-3 text-sm text-paper outline-none";

export function ProjectFilterSidebar({ action, category, categories, status, search, sortBy, direction, pageSize }: {
  action: string; category: string; categories: string[]; status: string; search: string; sortBy: string; direction: "asc" | "desc"; pageSize: number;
}) {
  return <aside aria-label="Project filters" data-color-scheme="dark" className="h-fit border border-white/12 bg-graphite/75 p-4 text-paper lg:sticky lg:top-24">
    <details open className="group">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-heading text-lg font-bold marker:hidden"><span>Filter projects</span><span aria-hidden="true" className="text-amber lg:hidden">＋</span></summary>
      <form action={action} className="mt-4 grid gap-4">
        <input name="search" type="hidden" value={search}/><input name="sortBy" type="hidden" value={sortBy}/><input name="direction" type="hidden" value={direction}/><input name="pageSize" type="hidden" value={pageSize}/>
        <label className="grid gap-2 text-xs font-semibold text-steel">Project status<select data-color-scheme="dark" className={fieldClass} defaultValue={status} name="projectStatus"><option value="">All project statuses</option><option value="ONGOING">Ongoing</option><option value="COMPLETED">Completed</option><option value="UPCOMING">Upcoming</option></select></label>
        <label className="grid gap-2 text-xs font-semibold text-steel">Category<select data-color-scheme="dark" className={fieldClass} defaultValue={category} name="category"><option value="">All categories</option>{categories.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
        <button className="min-h-11 cursor-pointer border border-amber bg-amber px-4 text-sm font-bold text-carbon transition-colors hover:bg-paper" type="submit">Apply filters</button>
        {(status || category) && <a className="text-sm font-semibold text-amber underline underline-offset-4" href={action}>Clear filters</a>}
      </form>
    </details>
  </aside>;
}
