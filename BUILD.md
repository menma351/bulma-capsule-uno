# Generar el aplicativo (no página web)

Este proyecto está preparado para empaquetarse como **aplicación nativa**:

## Android (APK)
```bash
npm install
npm install -g @capacitor/cli @capacitor/core
npx cap add android
npx cap sync android
npx cap open android
```
En Android Studio: Build → Generate Signed Bundle / APK.

## PC (Windows .exe)
```bash
npm install
npm install --save-dev electron electron-packager
npm run build:pc
```
El ejecutable aparece en `dist/`.

## Notas
- El `index.html` está optimizado para pantalla completa y comportamiento de app.
- Coloca las imágenes en la carpeta `images/`.
- En dispositivos móviles el juego entra en modo inmersivo automáticamente.
