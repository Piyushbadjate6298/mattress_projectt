import { useMemo, useState } from 'react';
import { FiGrid, FiList, FiSearch } from 'react-icons/fi';
import Breadcrumb from '../components/common/Breadcrumb.jsx';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import Pagination from '../components/common/Pagination.jsx';
import ProductCard from '../components/common/ProductCard.jsx';
import ProductGrid from '../components/product/ProductGrid.jsx';
import { categories, featuredProducts, sizes } from '../data/products.js';
import { formatCurrency } from '../utils/formatCurrency.js';

export default function ProductsPage() {
  const [view, setView] = useState('grid');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [size, setSize] = useState('All');
  const [price, setPrice] = useState(50000);
  const [sort, setSort] = useState('featured');
  const [page, setPage] = useState(1);

  const filteredProducts = useMemo(() => {
    const result = featuredProducts
      .filter((product) => product.name.toLowerCase().includes(search.toLowerCase()))
      .filter((product) => category === 'All' || product.category === category)
      .filter((product) => size === 'All' || product.size === size)
      .filter((product) => product.price <= Number(price));

    return [...result].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price;
      if (sort === 'price-high') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      return b.reviews - a.reviews;
    });
  }, [category, price, search, size, sort]);

  const perPage = 3;
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
  const paginatedProducts = filteredProducts.slice((page - 1) * perPage, page * perPage);

  return (
    <section className="section-padding bg-section">
      <div className="container-luxury">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Mattresses' }]} />
        <div className="my-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Catalog</p>
            <h1 className="mt-3 font-heading text-4xl font-extrabold">Mattress Collection</h1>
          </div>
          <p className="max-w-md text-slate-600">
            Product cards are ready for variants, filters, detail pages and API data.
          </p>
        </div>
        <div className="mb-8 rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
          <div className="grid gap-4 lg:grid-cols-[1fr_180px_180px_180px]">
            <div className="relative">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input className="pl-11" placeholder="Search mattresses" value={search} onChange={(event) => setSearch(event.target.value)} />
            </div>
            <select className="focus-ring rounded-lg border border-slate-200 px-4 py-3" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option>All</option>
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
            <select className="focus-ring rounded-lg border border-slate-200 px-4 py-3" value={size} onChange={(event) => setSize(event.target.value)}>
              <option>All</option>
              {sizes.map((item) => <option key={item}>{item}</option>)}
            </select>
            <select className="focus-ring rounded-lg border border-slate-200 px-4 py-3" value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
            <label className="text-sm font-semibold text-slate-600">
              Price up to {formatCurrency(Number(price))}
              <input type="range" min="10000" max="50000" step="1000" value={price} onChange={(event) => setPrice(event.target.value)} className="mt-2 w-full accent-amber-500" />
            </label>
            <div className="flex gap-2">
              <Button variant={view === 'grid' ? 'gold' : 'outline'} onClick={() => setView('grid')}><FiGrid /> Grid</Button>
              <Button variant={view === 'list' ? 'gold' : 'outline'} onClick={() => setView('list')}><FiList /> List</Button>
            </div>
          </div>
        </div>

        {view === 'grid' ? (
          <ProductGrid products={paginatedProducts} />
        ) : (
          <div className="space-y-5">
            {paginatedProducts.map((product) => (
              <div key={product.id} className="grid gap-5 rounded-lg bg-white p-4 shadow-sm md:grid-cols-[260px_1fr]">
                <ProductCard product={product} />
                <div className="flex flex-col justify-center">
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">{product.category}</p>
                  <h2 className="mt-2 font-heading text-2xl font-bold">{product.name}</h2>
                  <p className="mt-3 text-slate-600">{product.features.join(', ')}</p>
                  <p className="mt-4 text-xl font-extrabold">{formatCurrency(product.price)}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10">
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </div>
    </section>
  );
}
