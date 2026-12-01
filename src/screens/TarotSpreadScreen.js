import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import {
  DeckReadingSection,
  GlobalSynthesisSection,
  MajorSymbolismAstrologySection,
} from "../components/ReadingTabs";
import SpreadSelector from "../components/SpreadSelector";
import TarotBoard from "../components/TarotBoard";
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
  const [activeTab, setActiveTab] = useState("mayores");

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

      {activeTab === "mayores" && (
        <>
          <SpreadSelector
            title="1. Selección de tirada (22 Arcanos Mayores)"
            spreads={majorSpreads}
            selectedSpread={selectedMajorSpread}
            onSelectSpread={(key) => setSelectedMajorSpreadId(key)}
            allowReversed={allowReversedMajor}
            onToggleReversed={setAllowReversedMajor}
            onDraw={handleDrawMajors}
            onRevealAll={handleRevealAllMajors}
            hasDrawnCards={drawnMajors.length > 0}
            drawLabel="Barajar y repartir Mayores"
          />

          <TarotBoard
            title="2. Disposición y volteo"
            drawnCards={drawnMajors}
            onToggleCard={handleToggleMajor}
            emptyText='Elegí una tirada de Arcanos Mayores y tocá "Barajar y repartir".'
            keyPrefix="maj"
          />

          <DeckReadingSection
            title="3. Interpretación Arquetípica"
            emptyText="La lectura de los Arcanos Mayores aparecerá al repartir."
            unrevealedText="Carta boca abajo: revolvela arriba para leer su significado."
            drawnCards={drawnMajors}
            analysis={majorAnalysis}
            getInterpretation={obtenerInterpretacionCarta}
            keyPrefix="interp-maj"
          />

          <MajorSymbolismAstrologySection revealedCards={revealedMajors} />
        </>
      )}

      {activeTab === "menores" && (
        <>
          <SpreadSelector
            title="1. Tirada de Arcanos Menores (56 Naipes)"
            subtitle="Concretan circunstancias cotidianas, tiempos, personas y planos de acción."
            spreads={MINOR_SPREADS}
            selectedSpread={selectedMinorSpread}
            onSelectSpread={(key) => setSelectedMinorSpreadId(key)}
            allowReversed={allowReversedMinor}
            onToggleReversed={setAllowReversedMinor}
            onDraw={handleDrawMinors}
            onRevealAll={handleRevealAllMinors}
            hasDrawnCards={drawnMinors.length > 0}
            drawLabel="Barajar y repartir Menores"
          />

          <TarotBoard
            title="2. Cartas Menores en Mesa"
            drawnCards={drawnMinors}
            onToggleCard={handleToggleMinor}
            emptyText='Tocá "Barajar y repartir Menores" para sacar tus cartas cotidianas.'
            keyPrefix="min"
          />

          <DeckReadingSection
            title="3. Lectura Cotidiana"
            emptyText="Aquí verás la interpretación de los Arcanos Menores repartidos."
            unrevealedText="Carta boca abajo: revolvela para leer su significado."
            drawnCards={drawnMinors}
            analysis={minorAnalysis}
            getInterpretation={obtenerInterpretacionCarta}
            keyPrefix="interp-min"
          />
        </>
      )}

      {activeTab === "sintesis" && (
        <GlobalSynthesisSection synthesis={sintesisGlobal} />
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
});
