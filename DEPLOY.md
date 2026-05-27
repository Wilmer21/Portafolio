# 🚀 Guía de despliegue en Vercel paso a paso

Esta guía te lleva desde cero hasta tener tu portafolio publicado en internet con Vercel, **gratis**.

---

## Requisitos previos

- Tener el proyecto funcionando localmente (`pnpm dev` sin errores)
- Tener una cuenta de **GitHub** (si no, créala en [github.com](https://github.com))
- Tener una cuenta de **Vercel** (si no, créala en [vercel.com](https://vercel.com) — puedes registrarte con tu cuenta de GitHub)

---

## Paso 1 — Inicializar Git en el proyecto

Abre una terminal dentro de la carpeta del proyecto y ejecuta:

```bash
git init
git add .
git commit -m "feat: portafolio inicial"
```

---

## Paso 2 — Crear un repositorio en GitHub

1. Ve a [github.com/new](https://github.com/new)
2. Ponle el nombre que quieras, por ejemplo: `portafolio`
3. Déjalo **público** (es necesario para el plan gratuito de Vercel)
4. **No** marques ninguna opción extra (sin README, sin .gitignore)
5. Haz clic en **Create repository**

---

## Paso 3 — Conectar tu proyecto local con GitHub

GitHub te mostrará comandos al crear el repo. Usa estos (reemplaza `tuusuario` y `portafolio` con los tuyos):

```bash
git remote add origin https://github.com/tuusuario/portafolio.git
git branch -M main
git push -u origin main
```

Verifica en GitHub que todos tus archivos aparecen en el repositorio.

---

## Paso 4 — Importar el proyecto en Vercel

1. Ve a [vercel.com/new](https://vercel.com/new)
2. Haz clic en **Continue with GitHub** e inicia sesión
3. Vercel mostrará tus repositorios. Busca `portafolio` y haz clic en **Import**

---

## Paso 5 — Configurar el proyecto en Vercel

En la pantalla de configuración verás estas opciones:

| Campo | Valor |
|---|---|
| **Framework Preset** | Next.js *(se detecta automáticamente)* |
| **Root Directory** | `.` *(déjalo como está)* |
| **Build Command** | `pnpm build` |
| **Output Directory** | `.next` *(déjalo como está)* |
| **Install Command** | `pnpm install` |

> **Importante:** Haz clic en **"Override"** en Build Command e Install Command para escribir los comandos de pnpm.

Cuando todo esté configurado, haz clic en **Deploy**.

---

## Paso 6 — Esperar el despliegue

Vercel correrá estos pasos automáticamente:

1. Clona tu repositorio
2. Ejecuta `pnpm install`
3. Ejecuta `pnpm build`
4. Publica el resultado

El proceso tarda entre **1 y 3 minutos**. Cuando termine verás una pantalla de confeti 🎉 con la URL de tu sitio, algo como:

```
https://portafolio-tuusuario.vercel.app
```

---

## Paso 7 — Verificar que todo funciona

1. Abre la URL que te dio Vercel
2. Navega por todas las secciones del portafolio
3. Verifica que se vea bien en móvil (usa las DevTools del navegador)

---

## Paso 8 — Actualizar el portafolio en el futuro

Cada vez que hagas cambios y quieras publicarlos, solo tienes que hacer:

```bash
git add .
git commit -m "feat: descripción del cambio"
git push
```

Vercel detecta el push automáticamente y vuelve a desplegar en menos de 2 minutos. **¡Sin hacer nada más!**

---

## Paso 9 (Opcional) — Agregar un dominio personalizado

Si tienes un dominio propio (ej. `tunombre.dev`):

1. En el dashboard de Vercel, entra a tu proyecto
2. Ve a **Settings → Domains**
3. Escribe tu dominio y haz clic en **Add**
4. Vercel te dará registros DNS para configurar en tu proveedor de dominio (Namecheap, GoDaddy, Cloudflare, etc.)
5. Una vez propagados los DNS (puede tardar hasta 48h), tu dominio apuntará al portafolio con HTTPS automático

---

## Comandos útiles de referencia

```bash
# Ejecutar en modo desarrollo
pnpm dev

# Compilar para producción (igual que hace Vercel)
pnpm build

# Ejecutar la versión de producción localmente
pnpm start

# Revisar errores de linting
pnpm lint
```

---

## Personalizar el portafolio antes de publicar

Antes de subir a GitHub, actualiza estos archivos con tu información real:

| Archivo | Qué cambiar |
|---|---|
| `src/components/Hero.tsx` | Tu nombre y descripción |
| `src/components/About.tsx` | Tu bio y estadísticas |
| `src/components/Skills.tsx` | Tus habilidades y porcentajes |
| `src/components/Projects.tsx` | Tus proyectos reales |
| `src/components/Contact.tsx` | Tu email, LinkedIn, GitHub |
| `src/app/layout.tsx` | Metadata (título, descripción) |

---

> Hecho con Next.js 14 · React 18 · Tailwind CSS · Desplegado en Vercel
