import { useMemo, useState } from "react";
import { Link, useLoaderData } from "react-router-dom";

const priceValue = (price) =>
  parseFloat(String(price).replace(/[^0-9.]/g, "")) || 0;

const Phones = () => {
  const phones = useLoaderData();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const visiblePhones = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = query
      ? phones.filter((phone) => phone.name.toLowerCase().includes(query))
      : [...phones];
    if (sort === "price-asc") {
      filtered.sort((a, b) => priceValue(a.price) - priceValue(b.price));
    } else if (sort === "price-desc") {
      filtered.sort((a, b) => priceValue(b.price) - priceValue(a.price));
    }
    return filtered;
  }, [phones, search, sort]);

  return (
    <div>
      <p>number of phones: {visiblePhones.length}</p>
      <div>
        <input
          type="search"
          placeholder="Search phones by name"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
      {visiblePhones.length === 0 ? (
        <p>No phones match your search.</p>
      ) : (
        <div className="phone-container">
          {visiblePhones.map((phone) => (
            <Link
              key={phone.id}
              className="phone-div"
              to={`/phone/${phone.id}`}
            >
              <img src={phone.image} alt={phone.name} />
              <p>Name: {phone.name}</p>
              <p>Price: {phone.price}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Phones;
