const FilterSidebar = ({ filters, meta, onChange, onClear }) => {
  const toggleFilter = (key, value) => {
    const selected = filters[key] || [];
    const next = selected.includes(value)
      ? selected.filter((item) => item !== value)
      : [...selected, value];

    onChange({ ...filters, [key]: next });
  };

  const updateField = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  const group = (label, key, values) => (
    <div>
      <h3 className="mb-3 text-sm font-bold">{label}</h3>
      <div className="grid gap-2">
        {values.map((value) => (
          <label
            key={value}
            className="flex cursor-pointer items-center gap-2 text-sm text-slate-600 dark:text-slate-300"
          >
            <input
              type="checkbox"
              checked={(filters[key] || []).includes(value)}
              onChange={() => toggleFilter(key, value)}
              className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
            />
            {value}
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <aside className="surface h-fit p-4">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-black">Filters</h2>
        <button type="button" onClick={onClear} className="text-sm font-semibold text-brand-700">
          Clear
        </button>
      </div>

      <div className="grid gap-6">
        <div>
          <h3 className="mb-3 text-sm font-bold">Price range</h3>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              min="0"
              placeholder="Min"
              value={filters.minPrice}
              onChange={(event) => updateField('minPrice', event.target.value)}
              className="input-field"
            />
            <input
              type="number"
              min="0"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={(event) => updateField('maxPrice', event.target.value)}
              className="input-field"
            />
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold">Rating</h3>
          <select
            value={filters.rating}
            onChange={(event) => updateField('rating', event.target.value)}
            className="input-field"
          >
            <option value="">Any rating</option>
            <option value="4.5">4.5 and above</option>
            <option value="4">4.0 and above</option>
            <option value="3">3.0 and above</option>
          </select>
        </div>

        {group('Category', 'category', meta.categories || [])}
        {group('Brand', 'brand', meta.brands || [])}
        {group('Store', 'store', meta.stores || [])}
      </div>
    </aside>
  );
};

export default FilterSidebar;
