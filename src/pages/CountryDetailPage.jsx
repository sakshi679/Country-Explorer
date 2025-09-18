import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const CountryDetailPage = () => {
  const { countryName } = useParams();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    axios.get(`https://restcountries.com/v3.1/name/${countryName}`)
      .then(res => setCountry(res.data[0]))
      .catch(err => console.error(err));
  }, [countryName]);

  if (!country) return <h2>Loading...</h2>;

  return (
    <div className="detail">
      <img src={country.flags.png} alt={country.name.common} />
      <h2>{country.name.common}</h2>
      <p><b>Native Name:</b> {Object.values(country.name.nativeName || {})[0]?.common}</p>
      <p><b>Subregion:</b> {country.subregion}</p>
      <p><b>Top Level Domain:</b> {country.tld?.[0]}</p>
      <p><b>Currencies:</b> {country.currencies ? Object.values(country.currencies)[0].name : "N/A"}</p>
      <p><b>Languages:</b> {country.languages ? Object.values(country.languages).join(", ") : "N/A"}</p>
    </div>
  );
};

export default CountryDetailPage;
