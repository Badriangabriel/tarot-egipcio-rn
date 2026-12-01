import React, { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import TarotCard from "../components/TarotCard";
import cardsData from "../data/cards.json";
import minorArcanaData from "../data/minorArcana.json";
import spreadsData from "../data/spreads.json";
import {
  construirMazoMenores,
  generarAnalisisGeneral,
  generarSintesisLauraTuan,
  obtenerInterpretacionCarta,
  realizarTirada,
} from "../utils/tarotEngine";
import { getAstrologyGlyphs, getHebrewGlyph } from "../utils/tarotSymbols";

const MINOR_SPREADS = [
  {
    id: "menor-una",
    nombre: "Circunstancia puntual (1 carta)",
    descripcion: "Detalle práctico o energía cotidiana inmediata.",
    cantidadCartas: 1,
    posiciones: ["Circunstancia actual"],
  },
  {
    id: "menor-tres",
    nombre: "Acción, Mente y Materia (3 cartas)",
    descripcion: "Cómo se desenvuelve el hecho en lo cotidiano.",
    cantidadCartas: 3,
    posiciones: [
      "Impulso / Acción",
      "Claridad / Pensamiento",
      "Concreción / Resultado",
    ],
  },
  {
    id: "menor-cuatro",
    nombre: "Los 4 Pilares Elementales (4 cartas)",
    descripcion: "Diagnóstico práctico en Fuego, Agua, Aire y Tierra.",
    cantidadCartas: 4,
    posiciones: [
      "Fuego (Acción)",
      "Agua (Sentimiento)",
      "Aire (Pensamiento)",
      "Tierra (Materia)",
    ],
  },
];

export default function TarotSpreadScreen() {
  // Pestaña activa: "mayores" | "menores" | "sintesis"
  const [activeTab, setActiveTab] = useState("mayores");

  // --- ESTADO ARCANOS MAYORES ---
  const majorSpreads = Array.isArray(spreadsData)
    ? spreadsData
    : spreadsData.spreads || spreadsData.tiradas || [];

  const [selectedMajorSpreadId, setSelectedMajorSpreadId] = useState(
    majorSpreads[0]?.id ?? majorSpreads[0]?.nombre ?? null
  );
  const [allowReversedMajor, setAllowReversedMajor] = useState(true);
  const [drawnMajors, setDrawnMajors] = useState([]);

  const selectedMajorSpread = useMemo(() => {
    return (
      majorSpreads.find((s) => (s.id ?? s.nombre) === selectedMajorSpreadId) ||
      majorSpreads[0] ||
      null
    );
  }, [majorSpreads, selectedMajorSpreadId]);

  // --- ESTADO ARCANOS MENORES ---
  const minorDeck = useMemo(() => construirMazoMenores(minorArcanaData), []);
  const [selectedMinorSpreadId, setSelectedMinorSpreadId] = useState(
    MINOR_SPREADS[1].id
  );
  const [allowReversedMinor, setAllowReversedMinor] = useState(true);
  const [drawnMinors, setDrawnMinors] = useState([]);

  const selectedMinorSpread = useMemo(() => {
    return (
      MINOR_SPREADS.find((s) => s.id === selectedMinorSpreadId) ||
      MINOR_SPREADS[0]
    );
  }, [selectedMinorSpreadId]);

  // --- HANDLERS MAYORES ---
  const handleDrawMajors = () => {
    setDrawnMajors(
      realizarTirada({
        cards: cardsData,
        spread: selectedMajorSpread,
        allowReversed: allowReversedMajor,
      })
    );
  };

  const handleToggleMajor = (idx) => {
    setDrawnMajors((prev) =>
      prev.map((c, i) => (i === idx ? { ...c, isRevealed: !c.isRevealed } : c))
    );
  };

  const handleRevealAllMajors = () => {
    setDrawnMajors((prev) => prev.map((c) => ({ ...c, isRevealed: true })));
  };

  // --- HANDLERS MENORES ---
  const handleDrawMinors = () => {
    setDrawnMinors(
      realizarTirada({
        cards: minorDeck,
        spread: selectedMinorSpread,
        allowReversed: allowReversedMinor,
      })
    );
  };

  const handleToggleMinor = (idx) => {
    setDrawnMinors((prev) =>
      prev.map((c, i) => (i === idx ? { ...c, isRevealed: !c.isRevealed } : c))
    );
  };

  const handleRevealAllMinors = () => {
    setDrawnMinors((prev) => prev.map((c) => ({ ...c, isRevealed: true })));
  };

  // --- ANÁLISIS ---
  const revealedMajors = drawnMajors.filter((c) => c.isRevealed);
  const majorAnalysis = useMemo(
    () => generarAnalisisGeneral(drawnMajors, selectedMajorSpread),
    [drawnMajors, selectedMajorSpread]
  );

  const minorAnalysis = useMemo(
    () => generarAnalisisGeneral(drawnMinors, selectedMinorSpread),
    [drawnMinors, selectedMinorSpread]
  );

  const sintesisGlobal = useMemo(
    () => generarSintesisLauraTuan(drawnMajors, drawnMinors),
    [drawnMajors, drawnMinors]
  );

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.mainTitle}>Tarot Egipcio</Text>

      {/* NAVEGACIÓN PRINCIPAL POR PESTAÑAS */}
      <View style={styles.tabsBar}>
        <Pressable
          onPress={() => setActiveTab("mayores")}
          style={[styles.tabBtn, activeTab === "mayores" && styles.tabBtnActive]}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "mayores" && styles.tabTextActive,
            ]}
          >
            Arcanos Mayores
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setActiveTab("menores")}
          style={[styles.tabBtn, activeTab === "menores" && styles.tabBtnActive]}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "menores" && styles.tabTextActive,
            ]}
          >
            Arcanos Menores
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setActiveTab("sintesis")}
          style={[
            styles.tabBtn,
            activeTab === "sintesis" && styles.tabBtnActive,
          ]}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "sintesis" && styles.tabTextActive,
            ]}
          >
            Síntesis Global
          </Text>
        </Pressable>
      </View>

      {/* =================================================================== */}
      {/* PESTAÑA 1: ARCANOS MAYORES                                          */}
      {/* =================================================================== */}
      {activeTab === "mayores" && (
        <>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              1. Selección de tirada (22 Arcanos Mayores)
            </Text>
            <View style={styles.spreadsRow}>
              {majorSpreads.map((spread, idx) => {
                const key = spread.id ?? spread.nombre ?? idx;
                const active =
                  key ===
                  (selectedMajorSpread?.id ?? selectedMajorSpread?.nombre);
                return (
                  <Pressable
                    key={key}
                    onPress={() => setSelectedMajorSpreadId(key)}
                    style={[
                      styles.spreadChip,
                      active && styles.spreadChipActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.spreadChipText,
                        active && styles.spreadChipTextActive,
                      ]}
                    >
                      {spread.nombre}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {selectedMajorSpread?.descripcion ? (
              <Text style={styles.description}>
                {selectedMajorSpread.descripcion}
              </Text>
            ) : null}

            <View style={styles.switchRow}>
              <Text style={styles.labelText}>Permitir cartas invertidas</Text>
              <Switch
                value={allowReversedMajor}
                onValueChange={setAllowReversedMajor}
              />
            </View>

            <View style={styles.actionsRow}>
              <Pressable style={styles.primaryBtn} onPress={handleDrawMajors}>
                <Text style={styles.primaryBtnText}>
                  Barajar y repartir Mayores
                </Text>
              </Pressable>
              {drawnMajors.length > 0 && (
                <Pressable
                  style={styles.secondaryBtn}
                  onPress={handleRevealAllMajors}
                >
                  <Text style={styles.secondaryBtnText}>Revelar todas</Text>
                </Pressable>
              )}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>2. Disposición y volteo</Text>
            {drawnMajors.length === 0 ? (
              <Text style={styles.mutedText}>
                Elegí una tirada de Arcanos Mayores y tocá "Barajar y repartir".
              </Text>
            ) : (
              <View style={styles.cardsGrid}>
                {drawnMajors.map((card, idx) => (
                  <TarotCard
                    key={`maj-${card.id}-${idx}`}
                    card={card}
                    isRevealed={card.isRevealed}
                    isReversed={card.isReversed}
                    onPress={() => handleToggleMajor(idx)}
                  />
                ))}
              </View>
            )}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>3. Interpretación Arquetípica</Text>
            {drawnMajors.length === 0 ? (
              <Text style={styles.mutedText}>
                La lectura de los Arcanos Mayores aparecerá al repartir.
              </Text>
            ) : (
              <>
                <Text style={styles.summaryText}>{majorAnalysis.resumen}</Text>
                {drawnMajors.map((card, idx) => (
                  <View
                    key={`interp-maj-${card.id}-${idx}`}
                    style={styles.interpBox}
                  >
                    <Text style={styles.interpTitle}>
                      {card.positionIndex}. {card.positionName}
                    </Text>
                    <Text style={styles.interpBody}>
                      {card.isRevealed
                        ? obtenerInterpretacionCarta(card)
                        : "Carta boca abajo: revolvela arriba para leer su significado."}
                    </Text>
                  </View>
                ))}
              </>
            )}
          </View>

          {/* SIMBOLOGÍA Y ASTROLOGÍA */}
          <View style={styles.splitRow}>
            <View style={[styles.section, styles.splitCol]}>
              <Text style={styles.sectionTitle}>Simbología</Text>
              {revealedMajors.length === 0 ? (
                <Text style={styles.mutedText}>
                  Revelá una carta para ver su letra hebrea, símbolos y colores.
                </Text>
              ) : (
                revealedMajors.map((card, idx) => {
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
                    <View
                      key={`simb-${card.id}-${idx}`}
                      style={styles.detailBox}
                    >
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
              {revealedMajors.length === 0 ? (
                <Text style={styles.mutedText}>
                  Revelá una carta para consultar su correspondencia astrológica.
                </Text>
              ) : (
                revealedMajors.map((card, idx) => {
                  const astro = card.astrologia || {};
                  const astroGlyphs = getAstrologyGlyphs(astro);
                  return (
                    <View
                      key={`astro-${card.id}-${idx}`}
                      style={styles.detailBox}
                    >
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
        </>
      )}

      {/* =================================================================== */}
      {/* PESTAÑA 2: ARCANOS MENORES                                          */}
      {/* =================================================================== */}
      {activeTab === "menores" && (
        <>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              1. Tirada de Arcanos Menores (56 Naipes)
            </Text>
            <Text style={styles.subHint}>
              Concretan circunstancias cotidianas, tiempos, personas y planos de acción.
            </Text>

            <View style={styles.spreadsRow}>
              {MINOR_SPREADS.map((spread) => {
                const active = spread.id === selectedMinorSpread.id;
                return (
                  <Pressable
                    key={spread.id}
                    onPress={() => setSelectedMinorSpreadId(spread.id)}
                    style={[
                      styles.spreadChip,
                      active && styles.spreadChipActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.spreadChipText,
                        active && styles.spreadChipTextActive,
                      ]}
                    >
                      {spread.nombre}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.description}>
              {selectedMinorSpread.descripcion}
            </Text>

            <View style={styles.switchRow}>
              <Text style={styles.labelText}>Permitir cartas invertidas</Text>
              <Switch
                value={allowReversedMinor}
                onValueChange={setAllowReversedMinor}
              />
            </View>

            <View style={styles.actionsRow}>
              <Pressable style={styles.primaryBtn} onPress={handleDrawMinors}>
                <Text style={styles.primaryBtnText}>
                  Barajar y repartir Menores
                </Text>
              </Pressable>
              {drawnMinors.length > 0 && (
                <Pressable
                  style={styles.secondaryBtn}
                  onPress={handleRevealAllMinors}
                >
                  <Text style={styles.secondaryBtnText}>Revelar todas</Text>
                </Pressable>
              )}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>2. Cartas Menores en Mesa</Text>
            {drawnMinors.length === 0 ? (
              <Text style={styles.mutedText}>
                Tocá "Barajar y repartir Menores" para sacar tus cartas cotidianas.
              </Text>
            ) : (
              <View style={styles.cardsGrid}>
                {drawnMinors.map((card, idx) => (
                  <TarotCard
                    key={`min-${card.id}-${idx}`}
                    card={card}
                    isRevealed={card.isRevealed}
                    isReversed={card.isReversed}
                    onPress={() => handleToggleMinor(idx)}
                  />
                ))}
              </View>
            )}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>3. Lectura Cotidiana</Text>
            {drawnMinors.length === 0 ? (
              <Text style={styles.mutedText}>
                Aquí verás la interpretación de los Arcanos Menores repartidos.
              </Text>
            ) : (
              <>
                <Text style={styles.summaryText}>{minorAnalysis.resumen}</Text>
                {drawnMinors.map((card, idx) => (
                  <View
                    key={`interp-min-${card.id}-${idx}`}
                    style={styles.interpBox}
                  >
                    <Text style={styles.interpTitle}>
                      {card.positionIndex}. {card.positionName}
                    </Text>
                    <Text style={styles.interpBody}>
                      {card.isRevealed
                        ? obtenerInterpretacionCarta(card)
                        : "Carta boca abajo: revolvela para leer su significado."}
                    </Text>
                  </View>
                ))}
              </>
            )}
          </View>
        </>
      )}

      {/* =================================================================== */}
      {/* PESTAÑA 3: SÍNTESIS GLOBAL (MÉTODO LAURA TUAN)                      */}
      {/* =================================================================== */}
      {activeTab === "sintesis" && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Síntesis Integrada — Método El Tarot Egipcio (Laura Tuan)
          </Text>
          <Text style={styles.subHint}>
            Cruza el sentido arquetípico de los Arcanos Mayores con la concreción práctica de los Arcanos Menores.
          </Text>

          {!sintesisGlobal ? (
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
                  {sintesisGlobal.elementoDominante}
                </Text>
                <Text style={styles.interpBody}>
                  {sintesisGlobal.lecturaElemento}
                </Text>
                <Text style={[styles.interpBody, { marginTop: 6 }]}>
                  {sintesisGlobal.lecturaOrientacion}
                </Text>
              </View>

              <View style={styles.interpBox}>
                <Text style={styles.interpTitle}>
                  2. Fuerza Arquetípica (Arcanos Mayores —{" "}
                  {sintesisGlobal.totalMayores} revelados)
                </Text>
                <Text style={styles.interpBody}>
                  {sintesisGlobal.textoMayores}
                </Text>
              </View>

              <View style={styles.interpBox}>
                <Text style={styles.interpTitle}>
                  3. Concreción Cotidiana (Arcanos Menores —{" "}
                  {sintesisGlobal.totalMenores} revelados)
                </Text>
                <Text style={styles.interpBody}>
                  {sintesisGlobal.textoMenores}
                </Text>
              </View>

              <View style={styles.synthesisBanner}>
                <Text style={styles.interpTitle}>4. Consejo de Síntesis</Text>
                <Text style={styles.interpBody}>
                  {sintesisGlobal.consejoFinal}
                </Text>
              </View>
            </>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#110f0d",
  },
  content: {
    padding: 16,
    paddingBottom: 44,
  },
  mainTitle: {
    color: "#f5d78e",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 12,
  },
  tabsBar: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
    flexWrap: "wrap",
  },
  tabBtn: {
    flex: 1,
    minWidth: 105,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: "#1c1814",
    borderWidth: 1,
    borderColor: "#382f26",
    alignItems: "center",
  },
  tabBtnActive: {
    backgroundColor: "#d4af5a",
    borderColor: "#d4af5a",
  },
  tabText: {
    color: "#cfc5b8",
    fontSize: 13,
    fontWeight: "600",
    textAlign: "center",
  },
  tabTextActive: {
    color: "#110f0d",
    fontWeight: "700",
  },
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
  spreadsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 10,
  },
  spreadChip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: "#241f1a",
    borderWidth: 1,
    borderColor: "#3f352b",
  },
  spreadChipActive: {
    backgroundColor: "#e6c677",
    borderColor: "#e6c677",
  },
  spreadChipText: {
    color: "#f5efe6",
    fontSize: 13,
  },
  spreadChipTextActive: {
    color: "#110f0d",
    fontWeight: "700",
  },
  description: {
    color: "#cfc5b8",
    fontSize: 13,
    marginBottom: 10,
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 8,
  },
  labelText: {
    color: "#f5efe6",
    fontSize: 14,
  },
  actionsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 8,
  },
  primaryBtn: {
    backgroundColor: "#d4af5a",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  primaryBtnText: {
    color: "#110f0d",
    fontWeight: "700",
    fontSize: 14,
  },
  secondaryBtn: {
    backgroundColor: "#26211c",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#524638",
  },
  secondaryBtnText: {
    color: "#f5efe6",
    fontSize: 14,
  },
  cardsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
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