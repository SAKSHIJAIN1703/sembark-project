interface Props {
  categories: any[];
  selectedCategory: string;
  handleCategoryChange: (
    id: string
  ) => void;
  setShowSidebar?:any
}

const FilterSidebar = ({
  categories,
  selectedCategory,
  handleCategoryChange,
  setShowSidebar
}: Props) => {
  return (
    <div className="sidebar flex flex-col w-[250px] gap-[10px]">
      <h3 className="text-sm font-semibold">
        Categories
      </h3>

      {categories?.map((category) => (
        <label
          key={category.id}
          className="flex items-center gap-[8px]"
        >
          <input
            type="radio"
            name="category"
            checked={
              selectedCategory ===
              category.id.toString()
            }
            onChange={() =>
            {
              setShowSidebar&&setShowSidebar(false)
              handleCategoryChange(
                category.id.toString()
              )
            }
            }
          />

          {category.name}
        </label>
      ))}
    </div>
  );
};

export default FilterSidebar;