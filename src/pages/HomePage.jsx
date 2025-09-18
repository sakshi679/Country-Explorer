import { useEffect, useState } from "react";
import axios from "axios";
import CountryCard from "../components/CountryCard";

const HomePage = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://restcountries.com/v3.1/region/europe")
      .then(res => {
        setCountries(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="grid">
      {countries.map((c, idx) => (
        <CountryCard 
          key={idx}
          name={c.name}
          population={c.population}
          region={c.region}
          capital={c.capital ? c.capital[0] : "N/A"}
          flag={c.flags.png}
        />
      ))}
    </div>
  );
};

export default HomePage;
