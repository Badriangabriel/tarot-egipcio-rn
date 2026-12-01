import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { CARD_BACK_IMAGE, CARD_IMAGES } from "../assets/cardImages";

const ELEMENT_META = {
  Fuego: { simbolo: "🔥", acento: "#e07a38" },
  Agua: { simbolo: "💧", acento: "#4d96c8" },
  Aire: { simbolo: "🌬️", acento: "#9eb3c2" },
  Tierra: { simbolo: "🌿", acento: "#6b9e5e" },
};

export default function TarotCard({
  card,
  isRevealed = false,
  isReversed = false,
  onPress,
}) {
  const isMinor = card?.tipo === "menor";
  const lookupKey = isMinor
    ? card?.arcanoEgipcio ?? card?.numero ?? card?.id
    : card?.numero ?? card?.id;
  const source = isRevealed ? CARD_IMAGES?.[lookupKey] ?? null : null;
  const backSource = CARD_BACK_IMAGE;
  const tituloCarta = card?.nombre ?? card?.name ?? `Arcano ${card?.id ?? ""}`;
  const elemInfo = ELEMENT_META[card?.elemento] || {
    simbolo: "✦",
    acento: "#e6c677",
  };

  const etiquetaEgipcia =
    isMinor && card?.arcanoEgipcio
      ? `Arcano ${card.arcanoEgipcio}${
          card?.tituloEgipcio ? ` · ${card.tituloEgipcio}` : ""
        }`
      : "";

  return (
    <Pressable onPress={onPress} style={styles.cardBox}>
      <Text style={styles.positionLabel} numberOfLines={1}>
        {card?.positionIndex}. {card?.positionName}
      </Text>

      <View style={styles.imageFrame}>
        {!isRevealed ? (
          backSource ? (
            <Image source={backSource} style={styles.image} resizeMode="contain" />
          ) : (
            <View style={styles.placeholder}>
              <Text style={styles.backEmblem}>𓂀</Text>
              <Text style={styles.placeholderText}>Dorso</Text>
            </View>
          )
        ) : source ? (
          <Image
            source={source}
            style={[
              styles.image,
              {
                transform: [{ rotate: isReversed ? "180deg" : "0deg" }],
              },
            ]}
            resizeMode="contain"
          />
        ) : isMinor ? (
          <View
            style={[
              styles.minorCardFace,
              {
                borderColor: elemInfo.acento,
                transform: [{ rotate: isReversed ? "180deg" : "0deg" }],
              },
            ]}
          >
            {etiquetaEgipcia ? (
              <View style={styles.minorEgyptianBox}>
                <Text
                  style={[styles.minorArcaneBadge, { color: elemInfo.acento }]}
                >
                  {etiquetaEgipcia.toUpperCase()}
                </Text>
              </View>
            ) : null}

            <Text style={styles.minorElementSymbol}>{elemInfo.simbolo}</Text>
            <Text style={[styles.minorSuitLabel, { color: elemInfo.acento }]}>
              {card.elemento?.toUpperCase()}
            </Text>
            <Text style={styles.minorCardTitle}>{tituloCarta}</Text>
            <Text style={styles.minorPlaneText}>
              Plano {card.plano} · {card.eje}
            </Text>
          </View>
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>{tituloCarta}</Text>
          </View>
        )}
      </View>

      <Text style={styles.statusLabel} numberOfLines={2}>
        {isRevealed
          ? `${tituloCarta}${
              isMinor && card?.arcanoEgipcio ? ` [${card.arcanoEgipcio}]` : ""
            }${isReversed ? " (Invertida)" : " (Al derecho)"}`
          : "Tocar para revelar"}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cardBox: {
    width: 156,
    alignItems: "center",
    margin: 8,
    padding: 8,
    borderRadius: 10,
    backgroundColor: "#1b1815",
    borderWidth: 1,
    borderColor: "#3b3228",
  },
  positionLabel: {
    color: "#e6c677",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 6,
    textAlign: "center",
  },
  imageFrame: {
    width: 132,
    height: 215,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    borderRadius: 6,
    backgroundColor: "#110f0d",
  },
  image: {
    width: 132,
    height: 215,
  },
  minorCardFace: {
    width: "100%",
    height: "100%",
    padding: 7,
    borderWidth: 1.5,
    borderRadius: 6,
    backgroundColor: "#181410",
    justifyContent: "space-between",
    alignItems: "center",
  },
  minorEgyptianBox: {
    width: "100%",
    paddingVertical: 3,
    paddingHorizontal: 4,
    borderRadius: 4,
    backgroundColor: "rgba(230, 198, 119, 0.12)",
    alignItems: "center",
  },
  minorArcaneBadge: {
    fontSize: 8.5,
    fontWeight: "800",
    letterSpacing: 0.3,
    textAlign: "center",
  },
  minorElementSymbol: {
    fontSize: 22,
  },
  minorSuitLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },
  minorCardTitle: {
    color: "#f5efe6",
    fontSize: 13,
    fontWeight: "700",
    textAlign: "center",
  },
  minorPlaneText: {
    color: "#b4a899",
    fontSize: 10,
    textAlign: "center",
    marginBottom: 2,
  },
  backEmblem: {
    color: "#e6c677",
    fontSize: 26,
    marginBottom: 4,
  },
  placeholder: {
    padding: 8,
    alignItems: "center",
  },
  placeholderText: {
    color: "#f5efe6",
    fontSize: 12,
    textAlign: "center",
  },
  statusLabel: {
    color: "#f5efe6",
    fontSize: 12,
    marginTop: 6,
    textAlign: "center",
    minHeight: 32,
  },
});