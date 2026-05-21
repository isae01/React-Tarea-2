import { useState, useEffect } from "react";

// Componente para mostrar una imagen de un perro aleatorio
function PerrosAleatorios() {
  // Estado para almacenar la URL de la imagen del perro y el estado de carga
  const [imagenPerro, setImagenPerro] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Función para obtener una imagen de perro aleatoria desde la API
  const obtenerPerroAleatorio = async () => {
    setCargando(true);
    try {
      const respuesta = await fetch(
        "https://dog.ceo/api/breeds/image/random/10",
      );
      const resultado = await respuesta.json();
      setImagenPerro(resultado.message);
    } catch (error) {
      console.error("Error al obtener la imagen del perro:", error);
    } finally {
      setCargando(false);
    }
  };

  //Se ejecuta la función obtenerPerroAleatorio cuando el componente se monta por primera vez
  useEffect(() => {
    obtenerPerroAleatorio();
  }, []);

  //Si el estado de carga es verdadero, se muestra un indicador de carga. De lo contrario, se muestra la imagen del perro.
  if (cargando) {
    return (
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <img src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExd2htZjNqeWpxdGdqNmNrZzN5eHg2bXFuZDR2ZTdmMGhpbmkwa21uMCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/KG4PMQ0jyimywxNt8i/giphy.gif" />
      </div>
    );
  }

  // Se muestra la imagen del perro utilizando un elemento img. Se mapea la URL de la imagen del perro y se muestra en un elemento img con estilos para ajustar su tamaño y apariencia.
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "15px",
        maxWidth: "1000px",
        margin: "60px auto",
      }}
    >
      {imagenPerro.map((perro, index) => (
        <img
          key={index}
          src={perro}
          alt={`Perro ${index + 1}`}
          style={{
            width: "100%",
            height: "250px",
            objectFit: "cover",
          }}
        />
      ))}

      {/* boton para recargar nuevos perros */}
      <div style={{ textAlign: "center", margin: "30px 0 60px 0" }}>
        <button
          onClick={obtenerPerroAleatorio}
          style={{
            padding: "14px 28px",
            fontSize: "16px",
            backgroundColor: "#007BFF",
            color: "white",
            border: "none",
          }}
        >
          Recargar nuevos perros
        </button>
      </div>
    </div>
  );
}

export default PerrosAleatorios;
