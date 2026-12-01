import React from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";

export default function SpreadSelector({
  title,
  subtitle,
  spreads = [],
  selectedSpread,
  onSelectSpread,
  allowReversed = true,
  onToggleReversed,
  onDraw,
  onRevealAll,
  hasDrawnCards = false,
  drawLabel = "Barajar y repartir",
  revealAllLabel = "Revelar todas",
}) {
  const selectedKey = selectedSpread?.id ?? selectedSpread?.nombre ?? null;

  return (
    <View style={styles.section}>
      {title ? <Text style={styles.sectionTitle}>{title}</Text> : null}
      {subtitle ? <Text style={styles.subHint}>{subtitle}</Text> : null}

      <View style={styles.spreadsRow}>
        {spreads.map((spread, idx) => {
          const key = spread.id ?? spread.nombre ?? idx;
          const active = key === selectedKey;
          return (
            <Pressable
              key={String(key)}
              onPress={() => onSelectSpread?.(key, spread)}
              style={[styles.spreadChip, active && styles.spreadChipActive]}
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

      {selectedSpread?.descripcion ? (
        <Text style={styles.description}>{selectedSpread.descripcion}</Text>
      ) : null}

      {typeof onToggleReversed === "function" ? (
        <View style={styles.switchRow}>
          <Text style={styles.labelText}>Permitir cartas invertidas</Text>
          <Switch value={allowReversed} onValueChange={onToggleReversed} />
        </View>
      ) : null}

      <View style={styles.actionsRow}>
        <Pressable style={styles.primaryBtn} onPress={onDraw}>
          <Text style={styles.primaryBtnText}>{drawLabel}</Text>
        </Pressable>

        {hasDrawnCards && typeof onRevealAll === "function" ? (
          <Pressable style={styles.secondaryBtn} onPress={onRevealAll}>
            <Text style={styles.secondaryBtnText}>{revealAllLabel}</Text>
          </Pressable>
        ) : null}
      </View>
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
});
