# Bulma’s Capsule UNO

Videojuego temático del canal **Cómic Vore**.

## Lenguajes utilizados
- **HTML** → estructura de la interfaz
- **CSS** → estilos y animaciones
- **JavaScript** → lógica del juego, IA y control (modular en `/js`)
- **Python** → generador y validador de baraja (`python/deck_generator.py`)
- **JSON** → configuración (`config/game_config.json`)

## Estructura
```
js/          → lógica y animaciones (JavaScript)
python/      → herramientas en Python
config/      → configuración JSON
css/         → estilos
images/      → imágenes de personajes (DBZ)
```

## Ejecutar
Abre `index.html` en un navegador o empaqueta con Capacitor/Electron (ver `BUILD.md`).

## Generar baraja con Python
```bash
python python/deck_generator.py
```
