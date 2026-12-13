import { useMemo, useState } from "react";
import { Link, useLoaderData } from "react-router-dom";

const FAVORITES_KEY = "phone-client:favorite-ids";

const priceValue = (price) =>
  parseFloat(String(price).replace(/[^0-9.]/g, "")) || 0;

const loadFavoriteIds = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY));
    return Array.isArray(saved) ? saved.map(String) : [];
  } catch {
    return [];
  }
};

const Phones = () => {
  const phones = useLoaderData();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [favoriteIds, setFavoriteIds] = useState(loadFavoriteIds);
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const toggleFavorite = (id) => {
    const key = String(id);
    setFavoriteIds((current) => {
      const next = current.includes(key)
        ? current.filter((favoriteId) => favoriteId !== key)
        : [...current, key];
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      return next;
    });
  };

  const visiblePhones = useMemo(() => {
    const query = search.trim().toLowerCase();
    let filtered = query
      ? phones.filter((phone) => phone.name.toLowerCase().includes(query))
      : [...phones];
    if (favoritesOnly) {
      filtered = filtered.filter((phone) =>
        favoriteIds.includes(String(phone.id))
      );
    }
    if (sort === "price-asc") {
      filtered.sort((a, b) => priceValue(a.price) - priceValue(b.price));
    } else if (sort === "price-desc") {
      filtered.sort((a, b) => priceValue(b.price) - priceValue(a.price));
    }
    return filtered;
  }, [phones, search, sort, favoriteIds, favoritesOnly]);

  return (
    <div>
      <p>number of phones: {visiblePhones.length}</p>
      <p>favorites: {favoriteIds.length}</p>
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
        <label>
          <input
            type="checkbox"
            checked={favoritesOnly}
            onChange={(event) => setFavoritesOnly(event.target.checked)}
          />
          Favorites only
        </label>
      </div>
      {visiblePhones.length === 0 ? (
        <p>
          {favoritesOnly
            ? "No favorite phones match. Add a phone to favorites first."
            : "No phones match your search."}
        </p>
      ) : (
        <div className="phone-container">
          {visiblePhones.map((phone) => {
            const isFavorite = favoriteIds.includes(String(phone.id));
            return (
              <div key={phone.id} className="phone-div">
                <Link to={`/phone/${phone.id}`}>
                  <img src={phone.image} alt={phone.name} />
                  <p>Name: {phone.name}</p>
                  <p>Price: {phone.price}</p>
                </Link>
                <button
                  type="button"
                  aria-pressed={isFavorite}
                  onClick={() => toggleFavorite(phone.id)}
                >
                  {isFavorite ? "Remove from favorites" : "Add to favorites"}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Phones;
