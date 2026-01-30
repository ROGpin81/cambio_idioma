type Idioma = "es" | "en";

type Props = {
  idiomaActual: Idioma;
  cambiarIdioma: (idioma: Idioma) => void;
};

export default function BotonIngles({ idiomaActual, cambiarIdioma }: Props) {
  const activo = idiomaActual === "en";

  return (
    <button
      onClick={() => cambiarIdioma("en")}
      className={`px-4 py-2 border rounded ${
        activo ? "bg-black text-white" : "bg-white"
      }`}
    >
      Inglés
    </button>
  );
}
