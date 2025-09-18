import { Link } from "react-router-dom";

const CountryCard = ({ name, population, region, capital, flag }) => {
  return (
    <Link to={`/country/${name.common}`}>
      <div className="card">
        <img src={flag} alt={name.common} />
        <h3>{name.common}</h3>
        <p><b>Population:</b> {population.toLocaleString()}</p>
        <p><b>Region:</b> {region}</p>
        <p><b>Capital:</b> {capital}</p>
      </div>
    </Link>
  );
};

export default CountryCard;
