"use client";

import { useEffect, useState } from "react";
import BotonEspanol from "../Components/BotonEspanol";
import BotonIngles from "../Components/BotonIngles";

type Idioma = "es" | "en";

type Palabra = {
  es: string;
  en: string;
};

const PALABRAS: Palabra[] = [
  { es: "Casa", en: "House" },
  { es: "Perro", en: "Dog" },
  { es: "Comida", en: "Food" },
  { es: "Escuela", en: "School" },
  { es: "Libro", en: "Book" },
  { es: "Mesa", en: "Table" },
  { es: "Silla", en: "Chair" },
  { es: "Agua", en: "Water" },
  { es: "Sol", en: "Sun" },
  { es: "Luna", en: "Moon" },
];

export default function Home() {
  const [idioma, setIdioma] = useState<Idioma>("es");
  const [listaMostrada, setListaMostrada] = useState<string[]>([]);

  useEffect(() => {
    setListaMostrada(PALABRAS.map((p) => p[idioma]));
  }, [idioma]);

  const cambiarIdioma = (nuevoIdioma: Idioma) => {
    setIdioma(nuevoIdioma);
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <main className="w-full max-w-md">
        <h1 className="text-xl font-bold">Cambio de Idioma</h1>

        <div className="mt-4 flex gap-2">
          <BotonEspanol idiomaActual={idioma} cambiarIdioma={cambiarIdioma} />
          <BotonIngles idiomaActual={idioma} cambiarIdioma={cambiarIdioma} />
        </div>

        <ul className="mt-6 list-disc pl-6">
          {listaMostrada.map((palabra, index) => (
            <li key={index}>{palabra}</li>
          ))}
        </ul>
      </main>
    </div>
  );
}
