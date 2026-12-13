import { useState } from "react";
import { Link, useLoaderData } from "react-router-dom";

const FAVORITES_KEY = "phone-client:favorite-ids";

const loadFavoriteIds = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY));
    return Array.isArray(saved) ? saved.map(String) : [];
  } catch {
    return [];
  }
};

const Phone = () => {
  const phone = useLoaderData();
  const [favoriteIds, setFavoriteIds] = useState(loadFavoriteIds);
  const isFavorite = favoriteIds.includes(String(phone.id));

  const toggleFavorite = () => {
    const key = String(phone.id);
    const next = isFavorite
      ? favoriteIds.filter((favoriteId) => favoriteId !== key)
      : [...favoriteIds, key];
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    setFavoriteIds(next);
  };

  return (
    <div key={phone.id}>
      <Link to="/phones">← Back to all phones</Link>
      <img src={phone.image} alt={phone.name} />
      <p>Name: {phone.name}</p>
      <p>Price: {phone.price}</p>
      <p>{phone.description}</p>
      <button type="button" aria-pressed={isFavorite} onClick={toggleFavorite}>
        {isFavorite ? "Remove from favorites" : "Add to favorites"}
      </button>
    </div>
  );
};

export default Phone;
