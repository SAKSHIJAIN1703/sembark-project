interface Props {
  sort: string;
  setSort: (value: string) => void;
  showFilter?: any
  setShowFilter?: any
}

const SortDropdown = ({
  sort,
  setSort,
  showFilter,
  setShowFilter
}: Props) => {
  return showFilter ? (
    <div className="flex flex-col gap-3">
      <button
        onClick={() => { setShowFilter(false); setSort("asc") }}
        className={`border p-2  text-left flex justify-between items-center `}
      >
        Low To High
        {sort === "asc" && <svg viewBox="0 0 24 24" width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4.5 12.5l5 5L20 7" stroke="#000000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        </svg>}
      </button>

      <button
        onClick={() => { setShowFilter(false); setSort("desc") }}
        className={`border p-2  text-left flex justify-between items-center`}
      >
        High To Low
        {sort === "desc" && <svg viewBox="0 0 24 24" width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4.5 12.5l5 5L20 7" stroke="#000000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        </svg>}
      </button>
    </div>
  ) : (
    <select
      value={sort}
      onChange={(e) => setSort(e.target.value)}
      className="border rounded-lg px-4 py-2 outline-none"
    >
      <option value="" disabled>
        Sort
      </option>

      <option value="asc">Low To High</option>
      <option value="desc">High To Low</option>
    </select>
  );
};

export default SortDropdown;