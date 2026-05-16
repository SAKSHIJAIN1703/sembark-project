import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import FilterSidebar from "../components/FilterSidebar";
import SortDropdown from "../components/SortDropdown";
import { Product } from "../types/product";

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] =
    useState(true);
  const [categories, setCategories] = useState<any[]>([]);
  const [showSidebar, setShowSidebar] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [searchParams, setSearchParams] =
    useSearchParams();

  const selectedCategory =
    searchParams.get("category") || "";

  const sort = searchParams.get("sort") || "";

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [searchParams]);

  const fetchCategories = async () => {
    const response = await api.get("/categories");
    setCategories(response?.data);
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);

      let endpoint = "/products";

      if (selectedCategory) {
        endpoint += `/?categoryId=${selectedCategory}`;
      }

      const response = await api.get(endpoint);

      let data = response.data;

      if (sort === "asc") {
        data = data.sort(
          (a: Product, b: Product) =>
            a.price - b.price
        );
      }

      if (sort === "desc") {
        data = data.sort(
          (a: Product, b: Product) =>
            b.price - a.price
        );
      }

      setProducts(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (
    id: string
  ) => {

    setSearchParams({
      category: id,
      sort,
    });
  };

  const setSort = (value: string) => {
    setSearchParams({
      category: selectedCategory,
      sort: value,
    });
  };

  return (
    <div className="home-container md:flex grid gap-[20px] p-[20px] relative">

      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <FilterSidebar
          categories={categories}
          selectedCategory={selectedCategory}
          handleCategoryChange={handleCategoryChange}
        />
      </div>

      <div className="products-section flex-1">

        {/* Top Sort For Desktop */}
        <div className="hidden md:flex justify-between items-center mb-5">
          <h2 className="text-2xl font-semibold">
            Products
          </h2>

          <SortDropdown
            sort={sort}
            setSort={setSort}
          />
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-[400px]">
            Loading...
          </div>
        ) : products?.length > 0 ? (
          <div className="products-grid grid gap-[20px] mt-[20px] grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
            {products?.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="border flex justify-center items-center h-[400px] mt-2 rounded-xl">
            No Product Available
          </div>
        )}
      </div>

      {/* Mobile Bottom Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow-lg md:hidden z-50">
        <div className="grid grid-cols-2 items-center h-[50px]">

          {/* Filter */}
          <button
            className="flex flex-row items-center justify-center gap-1 border-r"
            onClick={() => setShowFilter(true)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4h18M6 12h12M10 20h4"
              />
            </svg>

            <span className="text-sm">Sort</span>
          </button>


          <button
            className="flex flex-row items-center justify-center gap-1"
            onClick={() => setShowSidebar(true)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L14 13.414V19a1 1 0 01-1.447.894l-2-1A1 1 0 0110 18v-4.586L3.293 6.707A1 1 0 013 6V4z"
              />
            </svg>

            <span className="text-sm">Filters</span>
          </button>
        </div>
      </div>
      {/* Mobile Filter Sidebar */}
      {showSidebar && (
        <div className="fixed inset-0 bg-black/40 z-50 md:hidden">
          <div className="w-[280px] h-full bg-white p-4 overflow-y-auto">

            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">
                Filters
              </h2>

              <button onClick={() => setShowSidebar(false)}>
                ✕
              </button>
            </div>

            <FilterSidebar
              categories={categories}
              selectedCategory={selectedCategory}
              handleCategoryChange={handleCategoryChange}
              setShowSidebar={setShowSidebar}
            />
          </div>
        </div>
      )}

      {/* Mobile Sort Drawer */}
      {showFilter && (
        <div className="fixed inset-0 bg-black/40 z-50 md:hidden flex items-end">
          <div className="bg-white w-full p-4">

            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">
                Sort By
              </h2>

              <button onClick={() => setShowFilter(false)}>
                ✕
              </button>
            </div>

            <SortDropdown
              sort={sort}
              setSort={setSort}
              showFilter={showFilter}
              setShowFilter={setShowFilter}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;