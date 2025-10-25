export default function BotonIdioma({ idioma, etiqueta, alCambiarIdioma }) {
  return (
    <button onClick={() => alCambiarIdioma(idioma)}>
      {etiqueta}
    </button>
  );
}