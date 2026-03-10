import { useEffect, useState } from "react";
import './Dogs.css';

function Dogs() {
  const [dog, setDog] = useState(null);
  const [loading, setLoading] = useState(false);

  const getDog = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "https://api.thedogapi.com/v1/images/search"
      );

      const data = await response.json();

      setDog(data[0].url);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDog();
  }, []);

  return (
    <div id='dogs'>
      <h1>Álbum de fotos dos pais de pet da Empresa</h1>

      {loading ? (
        <p>Carregando...</p>
      ) : (
        dog && <img src={dog} alt="Dog" width="500" />
      )}

      <br />
      <button onClick={getDog}>Novo cachorro</button>
    </div>
  );
}

export default Dogs;