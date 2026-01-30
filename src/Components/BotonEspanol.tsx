type Idioma = "es" | "en";

type Props = {
  idiomaActual: Idioma;
  cambiarIdioma: (idioma: Idioma) => void;
};

export default function BotonEspanol({ idiomaActual, cambiarIdioma }: Props) {
  const activo = idiomaActual === "es";

  return (
    <button
      onClick={() => cambiarIdioma("es")}
      className={`px-4 py-2 border rounded ${
        activo ? "bg-black text-white" : "bg-white"
      }`}
    >
      Español
    </button>
  );
}
