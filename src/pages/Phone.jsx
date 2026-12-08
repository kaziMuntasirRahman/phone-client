import { Link, useLoaderData } from "react-router-dom";

const Phone = () => {
  const phone = useLoaderData();

  return (
    <div key={phone.id}>
      <Link to="/phones">← Back to all phones</Link>
      <img src={phone.image} alt={phone.name} />
      <p>Name: {phone.name}</p>
      <p>Price: {phone.price}</p>
      <p>{phone.description}</p>
    </div>
  );
};

export default Phone;
