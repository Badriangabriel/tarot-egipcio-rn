import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { getAstrologyGlyphs, getHebrewGlyph } from "../utils/tarotSymbols";

export function DeckReadingSection({
  title,
  emptyText,
  unrevealedText = "Carta boca abajo: revolvela para leer su significado.",
  drawnCards = [],
  analysis,
  getInterpretation,
  keyPrefix = "interp",
}) {
  return (
    <View style={styles.section}>
      {title ? <Text style={styles.sectionTitle}>{title}</Text> : null}

      {drawnCards.length === 0 ? (
        <Text style={styles.mutedText}>{emptyText}</Text>
      ) : (
        <>
          {analysis?.resumen ? (
            <Text style={styles.summaryText}>{analysis.resumen}</Text>
          ) : null}

          {drawnCards.map((card, idx) => (
            <View key={`${keyPrefix}-${card.id}-${idx}`} style={styles.interpBox}>
              <Text style={styles.interpTitle}>
                {card.positionIndex}. {card.positionName}
              </Text>
              <Text style={styles.interpBody}>
                {card.isRevealed
                  ? typeof getInterpretation === "function"
                    ? getInterpretation(card)
                    : card.descripcion || ""
                  : unrevealedText}
              </Text>
            </View>
          ))}
        </>
      )}
    </View>
  );
}

export function MajorSymbolismAstrologySection({ revealedCards = [] }) {
  return (
    <View style={styles.splitRow}>
      <View style={[styles.section, styles.splitCol]}>
        <Text style={styles.sectionTitle}>Simbología</Text>
        {revealedCards.length === 0 ? (
          <Text style={styles.mutedText}>
            Revelá una carta para ver su letra hebrea, símbolos y colores.
          </Text>
        ) : (
          revealedCards.map((card, idx) => {
            const simb = card.simbologia || {};
            const letraObj = simb.letra_hebrea;
            const hebrewGlyph = getHebrewGlyph(
              typeof letraObj === "object" && letraObj !== null
                ? letraObj.letra || ""
                : String(letraObj || "")
            );
            const letraTexto =
              typeof letraObj === "object" && letraObj !== null
                ? `${letraObj.letra} (${letraObj.significado_literal}): ${letraObj.sentido_en_carta}`
                : letraObj || "No especificada";

            return (
              <View key={`simb-${card.id}-${idx}`} style={styles.detailBox}>
                <Text style={styles.detailCardName}>
                  {card.positionIndex}. {card.nombre}
                </Text>
                <Text style={styles.detailLine}>
                  <Text style={styles.detailLabel}>Letra hebrea: </Text>
                  <Text style={styles.glyphText}>{hebrewGlyph} </Text>
                  {letraTexto}
                </Text>
                {simb.simbolos_egipcios?.length > 0 && (
                  <Text style={styles.detailLine}>
                    <Text style={styles.detailLabel}>Símbolos: </Text>
                    {simb.simbolos_egipcios.map((item, sIdx) => (
                      <React.Fragment key={sIdx}>
                        {sIdx > 0 ? " • " : ""}
                        <Text style={styles.glyphText}>◈ </Text>
                        {item}
                      </React.Fragment>
                    ))}
                  </Text>
                )}
                {simb.colores_clave?.length > 0 && (
                  <Text style={styles.detailLine}>
                    <Text style={styles.detailLabel}>Colores: </Text>
                    {simb.colores_clave.map((item, cIdx) => (
                      <React.Fragment key={cIdx}>
                        {cIdx > 0 ? " • " : ""}
                        <Text style={styles.glyphText}>● </Text>
                        {item}
                      </React.Fragment>
                    ))}
                  </Text>
                )}
              </View>
            );
          })
        )}
      </View>

      <View style={[styles.section, styles.splitCol]}>
        <Text style={styles.sectionTitle}>Astrología</Text>
        {revealedCards.length === 0 ? (
          <Text style={styles.mutedText}>
            Revelá una carta para consultar su correspondencia astrológica.
          </Text>
        ) : (
          revealedCards.map((card, idx) => {
            const astro = card.astrologia || {};
            const astroGlyphs = getAstrologyGlyphs(astro);
            return (
              <View key={`astro-${card.id}-${idx}`} style={styles.detailBox}>
                <Text style={styles.detailCardName}>
                  {card.positionIndex}. {card.nombre}
                </Text>
                <Text style={styles.detailLine}>
                  <Text style={styles.detailLabel}>Correspondencia: </Text>
                  {astroGlyphs.length > 0 && (
                    <Text style={styles.glyphText}>
                      {astroGlyphs.join(" ")} ·{" "}
                    </Text>
                  )}
                  {astro.correspondencia} · Elemento {astro.elemento}
                </Text>
                <Text style={styles.detailLine}>
                  {astro.lectura_astrologica}
                </Text>
              </View>
            );
          })
        )}
      </View>
    </View>
  );
}

export function GlobalSynthesisSection({ synthesis }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>
        Síntesis Integrada — Método El Tarot Egipcio (Laura Tuan)
      </Text>
      <Text style={styles.subHint}>
        Cruza el sentido arquetípico de los Arcanos Mayores con la concreción práctica de los Arcanos Menores.
      </Text>

      {!synthesis ? (
        <View style={styles.interpBox}>
          <Text style={styles.interpBody}>
            Todavía no hay cartas reveladas. Realizá una tirada en "Arcanos Mayores" y/o en "Arcanos Menores", revelá las cartas y volvé a esta pestaña para obtener el diagnóstico completo.
          </Text>
        </View>
      ) : (
        <>
          <View style={styles.interpBox}>
            <Text style={styles.interpTitle}>
              1. Balance Elemental y Dinámica General
            </Text>
            <Text style={styles.detailLine}>
              <Text style={styles.detailLabel}>Elemento predominante: </Text>
              {synthesis.elementoDominante}
            </Text>
            <Text style={styles.interpBody}>{synthesis.lecturaElemento}</Text>
            <Text style={[styles.interpBody, { marginTop: 6 }]}>
              {synthesis.lecturaOrientacion}
            </Text>
          </View>

          <View style={styles.interpBox}>
            <Text style={styles.interpTitle}>
              2. Fuerza Arquetípica (Arcanos Mayores —{" "}
              {synthesis.totalMayores} revelados)
            </Text>
            <Text style={styles.interpBody}>{synthesis.textoMayores}</Text>
          </View>

          <View style={styles.interpBox}>
            <Text style={styles.interpTitle}>
              3. Concreción Cotidiana (Arcanos Menores —{" "}
              {synthesis.totalMenores} revelados)
            </Text>
            <Text style={styles.interpBody}>{synthesis.textoMenores}</Text>
          </View>

          <View style={styles.synthesisBanner}>
            <Text style={styles.interpTitle}>4. Consejo de Síntesis</Text>
            <Text style={styles.interpBody}>{synthesis.consejoFinal}</Text>
          </View>
        </>
      )}
    </View>
  );
}

export default function ReadingTabs(props) {
  return <DeckReadingSection {...props} />;
}

const styles = StyleSheet.create({
  section: {
    backgroundColor: "#171411",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#2e2720",
  },
  sectionTitle: {
    color: "#e6c677",
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 6,
  },
  subHint: {
    color: "#b4a899",
    fontSize: 12,
    marginBottom: 10,
  },
  summaryText: {
    color: "#f5efe6",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  interpBox: {
    backgroundColor: "#1f1b17",
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
  },
  interpTitle: {
    color: "#e6c677",
    fontWeight: "700",
    fontSize: 13,
    marginBottom: 4,
  },
  interpBody: {
    color: "#e7dfd3",
    fontSize: 13,
    lineHeight: 19,
  },
  splitRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
  },
  splitCol: {
    flex: 1,
    minWidth: 280,
    marginBottom: 0,
  },
  synthesisBanner: {
    backgroundColor: "#211c17",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#3a3026",
  },
  detailBox: {
    backgroundColor: "#1f1b17",
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
  },
  detailCardName: {
    color: "#f5d78e",
    fontWeight: "700",
    fontSize: 14,
    marginBottom: 4,
  },
  detailLine: {
    color: "#e7dfd3",
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 3,
  },
  detailLabel: {
    color: "#e6c677",
    fontWeight: "600",
  },
  glyphText: {
    color: "#e6c677",
    fontSize: 15,
    fontWeight: "700",
  },
  mutedText: {
    color: "#9e9488",
    fontSize: 13,
  },
});
