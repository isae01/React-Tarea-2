import PerrosAleatorios from "./Components/DogBreedSearch";
import { Caja } from "./Components/Caja";

function App() {
  return (
    <>
      <h2 style={{ marginLeft: "50px", marginTop: "70px" }}>
        1. Cambia el color de la caja
      </h2>
      <Caja />

      <h2 style={{ marginLeft: "50px", marginTop: "70px" }}>
        2. Mostrar razas de perros aleatorios
      </h2>
      <PerrosAleatorios />
    </>
  );
}

export default App;
