# Tarot Egipcio (`tarot-egipcio-rn`)

![Demo Tarot Egipcio](assets/prueba-app-tarot.gif)

![Vista previa de Tarot Egipcio](assets/prueba-app-tarot.jpg)

Aplicación multiplataforma desarrollada con **React Native** y **Expo Router** para realizar tiradas de **Tarot Egipcio**, consultar lecturas al derecho e invertidas, explorar simbología y astrología, y obtener una síntesis integrada entre Arcanos Mayores y Menores.

> **Demo web y vista previa:**
> - **Vista previa / captura:** incluida arriba en `assets/prueba-app-tarot.jpg`.
> - **Demo web publicada:** [https://tarot-egipcio.vercel.app](https://tarot-egipcio.vercel.app)

---

## Cómo usar la aplicación

1. **Elegí una pestaña principal:**
   - **Arcanos Mayores:** tiradas con los 22 Arcanos Mayores.
   - **Arcanos Menores:** tiradas con los 56 naipes menores vinculados a los Arcanos 23–78 (*Almas de Luna*).
   - **Síntesis Global:** integra las cartas reveladas de Mayores y Menores siguiendo el método de **Laura Tuan** (elemento predominante, orientación general, fuerza arquetípica, concreción cotidiana y consejo final).
2. **Seleccioná el tipo de tirada y opciones:**
   - Elegí una tirada disponible (1 carta, 3 cartas, 4 pilares elementales o las configuradas en `src/data/spreads.json`).
   - Activá o desactivá **"Permitir cartas invertidas"**.
3. **Repartí y revelá:**
   - Tocá **"Barajar y repartir"** para generar una tirada sin repetir cartas.
   - Tocá cada carta para voltearla individualmente o presioná **"Revelar todas"**.
   - En **Arcanos Mayores**, las cartas reveladas muestran además su **Simbología** (letra hebrea, símbolos egipcios y colores clave) y **Astrología**.

---

## Arquitectura del proyecto

```text
tarot-egipcio-rn/
├── src/
│   ├── app/
│   │   └── index.js                 # Punto de entrada con Expo Router
│   ├── assets/
│   │   └── cardImages.js            # Mapeo de ilustraciones de cartas
│   ├── components/
│   │   ├── TarotCard.js             # Tarjeta y dinámica de volteo
│   │   ├── SpreadSelector.js        # Selector de tirada, invertidas y acciones
│   │   ├── TarotBoard.js            # Mesa y disposición de cartas repartidas
│   │   └── ReadingTabs.js           # Lecturas, simbología/astrología y síntesis
│   ├── data/
│   │   ├── cards.json               # Datos de Arcanos Mayores
│   │   ├── minorArcana.json         # Base de Arcanos Menores
│   │   └── spreads.json             # Definición de tiradas
│   ├── screens/
│   │   └── TarotSpreadScreen.js     # Estado principal y navegación por pestañas
│   └── utils/
│       ├── tarotEngine.js           # Mazo, barajado, tiradas y síntesis
│       └── tarotSymbols.js          # Glifos hebreos y astrológicos
├── scripts/
│   └── copiar_mazo.py               # Utilidad en Python para organizar/copiar imágenes del mazo
├── tests/
│   └── tarotEngine.test.js          # Pruebas unitarias con Jest
├── app.json
└── package.json
```

---

## Equipo y roles

- **Arquitectura, React Native / Expo Router, UI y calidad:** estructura del proyecto, modularización en componentes (`SpreadSelector`, `TarotBoard`, `ReadingTabs`), configuración de Expo/salida web, pruebas unitarias con Jest y documentación.
- **Lógica de los 78 Arcanos, datos/Python y dinámica de cartas:** modelado de datos, preparación de recursos con Python (`scripts/copiar_mazo.py`), reglas de Arcanos Mayores y Menores, significados al derecho/invertidos y comportamiento de tiradas/volteo.

---

## Ejecución, build web y pruebas

### Levantar en desarrollo
```bash
npm install
npx expo start
```
Abrí en navegador (`w`) o escaneá el QR con **Expo Go**.

### Exportar versión web estática
```bash
npx expo export -p web
```

### Correr pruebas unitarias
```bash
npm test
```

### Script en Python (`scripts/copiar_mazo.py`)
Toma las rutas de imágenes definidas en `src/data/cards.json` y copia los archivos `.png` correspondientes desde `assets/cards/` hacia la ruta esperada dentro del repositorio:
```bash
python scripts/copiar_mazo.py
```

---
- **Demo web publicada:** [https://tarot-egipcio.vercel.app/](https://tarot-egipcio.vercel.app/)
- **Limitaciones actuales:** los datos del mazo se cargan localmente desde JSON sin backend remoto; la correspondencia con *Almas de Luna* y la generación/distribución final de APK offline dependen del set de datos y del empaquetado correspondiente.
- **Uso de IA:** se empleó asistencia de inteligencia artificial para apoyar la refactorización de componentes, la depuración de rutas/configuración, la redacción de pruebas con Jest y la documentación, validando todos los cambios en el código y en los tests.
