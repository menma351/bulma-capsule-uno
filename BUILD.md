# Cómo generar el videojuego para Android y PC

## Requisitos previos
- Node.js instalado (https://nodejs.org)
- Para Android: Android Studio + SDK

## 1. PC (Windows .exe)
```bash
npm install
npm run build:pc
```
El ejecutable saldrá en la carpeta `dist/`.

## 2. Android (APK)
```bash
npm install -g @capacitor/cli @capacitor/core
npx cap add android
npm run build:android
```
Luego en Android Studio: Build → Generate Signed Bundle / APK.

## Jugar en navegador (cualquier PC o móvil)
```bash
npx serve .
```
O simplemente abre `index.html` en el navegador.

---
El juego es 100% JavaScript. Puedes mejorarlo libremente.
