import React from "react";
import { StyleSheet, Text, View } from "react-native";
import TarotCard from "./TarotCard";

export default function TarotBoard({
  title = "2. Disposición y volteo",
  drawnCards = [],
  onToggleCard,
  emptyText = 'Elegí una tirada y tocá "Barajar y repartir".',
  keyPrefix = "card",
}) {
  return (
    <View style={styles.section}>
      {title ? <Text style={styles.sectionTitle}>{title}</Text> : null}

      {drawnCards.length === 0 ? (
        <Text style={styles.mutedText}>{emptyText}</Text>
      ) : (
        <View style={styles.cardsGrid}>
          {drawnCards.map((card, idx) => (
            <TarotCard
              key={`${keyPrefix}-${card.id}-${idx}`}
              card={card}
              isRevealed={card.isRevealed}
              isReversed={card.isReversed}
              onPress={() => onToggleCard?.(idx)}
            />
          ))}
        </View>
      )}
    </View>
  );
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
  cardsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  mutedText: {
    color: "#9e9488",
    fontSize: 13,
  },
});
