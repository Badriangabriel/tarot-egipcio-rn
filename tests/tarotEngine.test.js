const {
  construirMazoMenores,
  realizarTirada,
  obtenerInterpretacionCarta,
} = require("../src/utils/tarotEngine");

const minorArcanaData = require("../src/data/minorArcana.json");
const majorArcanaData = require("../src/data/cards.json");
const spreadsData = require("../src/data/spreads.json");

describe("tarotEngine", () => {
  test("una tirada de 3 cartas devuelve 3 cartas sin repetir", () => {
    const mazoMenores = construirMazoMenores(minorArcanaData);
    expect(Array.isArray(mazoMenores)).toBe(true);
    expect(mazoMenores.length).toBeGreaterThanOrEqual(3);

    const spreadTresCartas =
      spreadsData.find((s) => s.id === "tres-cartas" || s.cantidadCartas === 3) || {
        cantidadCartas: 3,
        posiciones: ["Pasado", "Presente", "Futuro"],
      };

    const tirada = realizarTirada({
      cards: mazoMenores,
      spread: spreadTresCartas,
      allowReversed: true,
    });

    expect(tirada).toHaveLength(3);

    const ids = tirada.map((card) => card.id);
    const idsUnicos = new Set(ids);
    expect(idsUnicos.size).toBe(3);
  });

  test("cada carta tiene interpretacion normal e invertida", () => {
    const mazoMenores = construirMazoMenores(minorArcanaData);
    expect(mazoMenores.length).toBeGreaterThan(0);

    for (const cartaMenor of mazoMenores) {
      expect(typeof cartaMenor.lecturaNormal).toBe("string");
      expect(cartaMenor.lecturaNormal.trim().length).toBeGreaterThan(0);

      expect(typeof cartaMenor.lecturaInvertida).toBe("string");
      expect(cartaMenor.lecturaInvertida.trim().length).toBeGreaterThan(0);

      const interpNormal = obtenerInterpretacionCarta({ ...cartaMenor, isReversed: false });
      const interpInvertida = obtenerInterpretacionCarta({ ...cartaMenor, isReversed: true });

      expect(typeof interpNormal).toBe("string");
      expect(interpNormal.trim().length).toBeGreaterThan(0);

      expect(typeof interpInvertida).toBe("string");
      expect(interpInvertida.trim().length).toBeGreaterThan(0);
    }

    const mayores = Array.isArray(majorArcanaData)
      ? majorArcanaData
      : majorArcanaData?.cards || majorArcanaData?.arcanos || [];

    expect(mayores.length).toBeGreaterThan(0);

    for (const cartaMayor of mayores) {
      const interp = cartaMayor.interpretacion || {};
      const derecha = interp.derecha || cartaMayor.descripcion || "";
      const invertida = interp.invertida || cartaMayor.descripcion || "";

      expect(typeof derecha).toBe("string");
      expect(derecha.trim().length).toBeGreaterThan(0);

      expect(typeof invertida).toBe("string");
      expect(invertida.trim().length).toBeGreaterThan(0);
    }
  });
});
