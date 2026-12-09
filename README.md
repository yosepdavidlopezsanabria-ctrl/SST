# NEXORA TECH S.A.S. — Sistema Interactivo de Documentación y Gestión SST

Aplicación web interactiva de estética editorial suiza y monocromática desarrollada para la **Actividad 7 (RAP 02 y RAP 03)** del programa **Análisis y Desarrollo de Software (ADSO) — SENA**.

- **Empresa base:** NEXORA TECH S.A.S. (28 trabajadores · 5 áreas de trabajo)
- **Aprendiz:** Yosep David López Sanabria
- **Instructora:** Diana Constanza Perdomo
- **Competencia:** Aplicar prácticas de protección ambiental, seguridad y salud en el trabajo de acuerdo con las políticas organizacionales y la normatividad vigente.

## Módulos integrados

1. **01 · Empresa y Diagnóstico SST** *(Actividad 1)*: Ficha institucional, resumen ejecutivo conectado en vivo a la Matriz GTC 45 y la Auditoría QA, 5 áreas operativas y diagnóstico reflexivo completo (7 peligros, impactos ambientales, prevención mediante software y conclusión).
2. **02 · Matriz de Peligros GTC 45**: 18 peligros realistas en las 5 áreas, filtros combinables por nivel (`I–IV`), área, clasificación y texto, panel lateral con valoración cuantitativa (`ND`, `NE`, `NP`, `NC`, `NR`) y Jerarquía de Controles, más formulario de registro con cálculo automático y guardado en `localStorage`.
3. **03 · Pausas Activas y Temporizador de Fatiga**: Regla `20-20-20`, descanso activo `50/5` y modo `Demo 10s` con alerta sonora sutil (Web Audio API silenciable), indicador persistente en la barra superior y rutinas guiadas en 3 categorías (*Manos y muñecas*, *Tronco, cuello y espalda* y *Descanso visual*).
4. **04 · Galería 20 Peligros Antes / Después** *(Actividad 6)*: Catálogo técnico numerado `01`–`20` con comparador deslizante interactivo, esquemas técnicos SVG monocromáticos y carga de fotografías locales reales por registro.
5. **05 · Glosario SST (30 términos)** *(Actividad 2)*: Los 30 términos exactos con definición literal y ejemplo aplicado en NEXORA TECH S.A.S., buscador en vivo con resaltado e índice alfabético y numérico.
6. **06 · Marco Legal de SST** *(Actividad 3)*: Los 20 puntos completos del Taller de Legislación Básica de SST (Ley 100/1993, siglas, Ley 1438/2011, Res. 2013/1986 y COPASST, Dec. 1477/2014, Res. 3461/2025, Ley 1010/2006, Res. 1401/2007, Ley 1562/2012 y Res. 0312/2019).
7. **07 · Puesto de Trabajo Ideal para Desarrolladores**: Plano ergonómico SVG interactivo con 10 puntos inspeccionables y especificación en 4 ejes (*Medidas ergonómicas*, *Iluminación*, *Periféricos* y *Gestión de cables*).
8. **08 · Lista de Chequeo QA**: Auditoría en 4 categorías (ergonomía cognitiva, visual, física y eléctrica/segura) con cálculo automático global y por categoría, hallazgos críticos, persistencia en `localStorage`, exportación a CSV e impresión optimizada para PDF (`@media print`).

## Ejecución local

No requiere compilación ni instalación de dependencias:

- Abra [index.html](index.html) directamente en el navegador, o ejecute un servidor estático local (`npx serve .` o `python -m http.server 8080`).

## Despliegue en GitHub + Vercel o Render

### 1. Subir a GitHub

```bash
git init
git add .
git commit -m "Actividad 7 SST - Plataforma NEXORA TECH S.A.S."
git branch -M main
git remote add origin https://github.com/TU_USUARIO/nexora-sst-adso.git
git push -u origin main
```

### 2. Desplegar en Vercel (Static Site)

1. Ingrese a [vercel.com](https://vercel.com) → **Add New → Project**.
2. Importe el repositorio de GitHub `nexora-sst-adso`.
3. En **Framework Preset**, seleccione **Other** (sin Build Command y Output Directory `.`).
4. Haga clic en **Deploy**.

### 3. Desplegar en Render (Static Site)

1. Ingrese a [render.com](https://render.com) → **New + → Static Site**.
2. Conecte su repositorio de GitHub `nexora-sst-adso`.
3. Configure **Build Command**: *(vacío)* y **Publish Directory**: `.`.
4. Haga clic en **Create Static Site**.
