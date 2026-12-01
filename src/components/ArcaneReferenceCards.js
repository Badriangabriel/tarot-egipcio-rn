import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { getAstrologyGlyphs, getHebrewGlyph } from "../utils/tarotSymbols";

export function SimbologiaCard({ card }) {
  const simb = card?.simbologia || {};
  const hebrewObj = simb?.letra_hebrea || {};
  const hebrewGlyph = getHebrewGlyph(hebrewObj?.letra || "");
  const simbolosList = Array.isArray(simb?.simbolos_egipcios)
    ? simb.simbolos_egipcios
    : [];
  const coloresList = Array.isArray(simb?.colores_clave)
    ? simb.colores_clave
    : [];

  return (
    <View style={styles.box}>
      <Text style={styles.title}>
        {card.numero}. {card.nombre}
      </Text>

      <Text style={styles.row}>
        <Text style={styles.label}>Letra hebrea: </Text>
        <Text style={styles.glyph}>{hebrewGlyph} </Text>
        {hebrewObj?.letra}
        {hebrewObj?.significado_literal ? ` (${hebrewObj.significado_literal})` : ""}
        {hebrewObj?.sentido_en_carta ? `: ${hebrewObj.sentido_en_carta}` : ""}
      </Text>

      {simbolosList.length > 0 && (
        <Text style={styles.row}>
          <Text style={styles.label}>Símbolos: </Text>
          {simbolosList.map((item, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 ? " • " : ""}
              <Text style={styles.glyph}>◈ </Text>
              {item}
            </React.Fragment>
          ))}
        </Text>
      )}

      {coloresList.length > 0 && (
        <Text style={styles.row}>
          <Text style={styles.label}>Colores: </Text>
          {coloresList.map((item, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 ? " • " : ""}
              <Text style={styles.glyph}>● </Text>
              {item}
            </React.Fragment>
          ))}
        </Text>
      )}
    </View>
  );
}

export function AstrologiaCard({ card }) {
  const astro = card?.astrologia || {};
  const glyphs = getAstrologyGlyphs(astro);
  const detalleLinea = [
    astro?.correspondencia,
    astro?.elemento ? `Elemento ${astro.elemento}` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <View style={styles.box}>
      <Text style={styles.title}>
        {card.numero}. {card.nombre}
      </Text>

      <Text style={styles.row}>
        <Text style={styles.label}>Correspondencia: </Text>
        {glyphs.length > 0 && (
          <Text style={styles.glyph}>{glyphs.join(" ")} — </Text>
        )}
        {detalleLinea}
      </Text>

      {astro?.lectura_astrologica ? (
        <Text style={styles.desc}>{astro.lectura_astrologica}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: "#1b1712",
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#332a1f",
  },
  title: {
    color: "#e6c677",
    fontWeight: "700",
    fontSize: 15,
    marginBottom: 6,
  },
  row: {
    color: "#f2ece1",
    fontSize: 13.5,
    lineHeight: 20,
    marginBottom: 4,
  },
  label: {
    color: "#d4b46a",
    fontWeight: "700",
  },
  glyph: {
    color: "#e6c677",
    fontSize: 15,
    fontWeight: "700",
  },
  desc: {
    color: "#d8d0c3",
    fontSize: 13.5,
    lineHeight: 19,
  },
});