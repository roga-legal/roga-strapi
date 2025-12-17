# 📚 CMS ROGA - Documentación

Sistema de gestión de contenidos (CMS) basado en Strapi 5 para el sitio web del despacho de abogados.

## 🚀 Inicio Rápido

### Acceder al Panel de Administración

1. **URL del Admin**: http://localhost:1337/admin
2. **Iniciar sesión** con tus credenciales de administrador
3. **API Documentation (Swagger UI)**: http://localhost:1337/swagger

### Comandos Principales

```bash
# Iniciar en modo desarrollo (con auto-recarga)
npm run dev

# Iniciar en modo producción
npm start

# Construir el proyecto
npm run build
```

---

## 📝 Tipos de Contenido

### 1. 📰 **Artículos** (Collection Type)

**Propósito**: Blog jurídico y publicaciones profesionales para demostrar expertise y atraer clientes mediante contenido de valor.

#### Campos:

| Campo | Tipo | Descripción | Obligatorio |
|-------|------|-------------|-------------|
| **Título** | Texto corto | Título del artículo (máx. 200 caracteres) | ✅ Sí |
| **Slug** | UID | URL amigable (se genera automáticamente del título) | ✅ Sí |
| **Fecha de Creación** | Fecha | Fecha de publicación del artículo | ❌ No |
| **Extracto** | Texto | Resumen breve (máx. 400 caracteres) que aparece en listados | ❌ No |
| **Contenido** | Rich Text | Contenido completo del artículo con formato | ✅ Sí |
| **Área de Práctica** | Relación | Vincula el artículo con un área de especialización | ❌ No |
| **Autor** | Texto corto | Nombre del autor (máx. 100 caracteres) | ❌ No |
| **Imagen de Portada** | Imagen | Imagen principal del artículo | ❌ No |
| **Tiempo de Lectura** | Número | Minutos estimados de lectura (1-120) | ❌ No |
| **Artículos Relacionados** | Relación | Otros artículos relacionados (2-4 recomendados) | ❌ No |
| **Archivos Adjuntos** | Componente (repetible) | Documentos adicionales (PDFs de legislación, modelos, guías) | ❌ No |
| **SEO** | Componente | Metadatos para optimización en buscadores | ❌ No |

**🔑 Consejos de uso:**
- Usa títulos descriptivos con palabras clave relevantes
- Incluye siempre imagen de portada (tamaño recomendado: 1200x800px)
- Vincula artículos con áreas de práctica para mejor organización
- Adjunta recursos descargables: modelos de contratos, guías en PDF, legislación comentada
- Los documentos adjuntos aumentan el valor del contenido y el tiempo en página
- Rellena los campos SEO para aparecer mejor en Google

---

### 2. 👨‍⚖️ **Perfiles de Abogados** (Collection Type)

**Propósito**: Perfiles profesionales de los abogados del despacho. Puedes crear múltiples perfiles para despachos con varios abogados.

#### Campos:

| Campo | Tipo | Descripción | Obligatorio |
|-------|------|-------------|-------------|
| **Nombre Completo** | Texto corto | Nombre completo del abogado (máx. 100 caracteres) | ✅ Sí |
| **Título Profesional** | Texto corto | Ej: "Abogado especialista en Derecho Civil" | ❌ No |
| **Foto de Perfil** | Imagen | Foto profesional (mín. 800x800px, fondo neutro) | ❌ No |
| **Biografía Corta** | Texto | Resumen de 300 caracteres para previsualizaciones | ❌ No |
| **Biografía Completa** | Rich Text | Trayectoria, formación, experiencia y filosofía | ❌ No |
| **Número de Colegiado** | Texto corto | Ej: "ICAM 12345" (obligatorio legalmente) | ❌ No |
| **Años de Experiencia** | Número | Solo el número (ej: 15) | ❌ No |
| **Idiomas** | JSON | Formato: ["Español", "Inglés", "Francés"] | ❌ No |
| **Email** | Email | Email profesional de contacto | ❌ No |
| **Teléfono** | Texto corto | Formato: +34 91 234 56 78 | ❌ No |
| **Ubicación** | Texto corto | Ej: "Madrid, España" (mejora SEO local) | ❌ No |
| **LinkedIn** | URL | URL completa del perfil de LinkedIn | ❌ No |
| **CV** | Archivo PDF | Currículum descargable | ❌ No |
| **Archivos Adjuntos** | Componente (repetible) | Documentos adicionales (certificados, títulos, publicaciones) | ❌ No |
| **SEO** | Componente | Metadatos para la página de perfil | ❌ No |

**🔑 Consejos de uso:**
- Crea un perfil para cada abogado del despacho
- Usa fotos profesionales de calidad para todos
- Incluye el número de colegiado (da credibilidad y es obligatorio)
- La biografía completa debe tener 3-5 párrafos por abogado
- Adjunta certificados, títulos académicos o publicaciones en "Archivos Adjuntos"

---

### 3. ⚖️ **Áreas de Práctica** (Collection Type)

**Propósito**: Especialidades legales del despacho. Define los servicios que ofreces.

#### Campos:

| Campo | Tipo | Descripción | Obligatorio |
|-------|------|-------------|-------------|
| **Nombre** | Texto corto | Nombre del área (ej: "Derecho Civil", máx. 100) | ✅ Sí |
| **Slug** | UID | URL amigable (se genera automáticamente) | ✅ Sí |
| **Descripción Corta** | Texto | Resumen de 300 caracteres para tarjetas | ❌ No |
| **Descripción Completa** | Rich Text | Explicación detallada de los servicios | ❌ No |
| **Icono** | Imagen/Archivo | Icono representativo (SVG o PNG pequeño) | ❌ No |
| **Imagen de Portada** | Imagen | Imagen principal de la página del área | ❌ No |
| **Orden** | Número | Define el orden de visualización (0 = primero) | ❌ No |
| **Artículos** | Relación | Artículos vinculados a esta área | - |
| **Casos** | Relación | Casos de experiencia de esta área | - |
| **Activa** | Booleano | Marca si el área está activa/visible | ✅ Sí |
| **Archivos Adjuntos** | Componente (repetible) | Documentos de referencia (guías, FAQ, legislación) | ❌ No |
| **SEO** | Componente | Metadatos para la página del área | ❌ No |

**🔑 Consejos de uso:**
- Crea 4-8 áreas de práctica principales
- Usa el campo "Orden" para priorizar las más importantes
- Incluye palabras clave en el nombre y descripción
- Adjunta documentos de referencia: guías legales en PDF, FAQ, legislación aplicable
- Los documentos descargables posicionan tu sitio como recurso de autoridad
- Desactiva áreas temporalmente sin borrarlas (campo "Activa")

---

### 4. 💼 **Casos de Experiencia** (Collection Type)

**Propósito**: Casos de éxito anonimizados que demuestran tu metodología y resultados.

#### Campos:

| Campo | Tipo | Descripción | Obligatorio |
|-------|------|-------------|-------------|
| **Título** | Texto corto | Título ANONIMIZADO del caso (máx. 150) | ✅ Sí |
| **Slug** | UID | URL amigable (se genera automáticamente) | ✅ Sí |
| **Área de Práctica** | Relación | Especialidad legal del caso | ✅ Sí |
| **Resumen** | Texto | Resumen de 400 caracteres para listados | ❌ No |
| **Problema** | Rich Text | Situación inicial del cliente (ANONIMIZADO) | ❌ No |
| **Enfoque** | Rich Text | Estrategia legal y acciones tomadas | ❌ No |
| **Resultado** | Rich Text | Desenlace y beneficios obtenidos | ❌ No |
| **Imagen de Portada** | Imagen | Imagen GENÉRICA ilustrativa (1200x800px) | ❌ No |
| **Orden** | Número | Para priorizar casos destacados | ❌ No |
| **Fecha de Finalización** | Fecha | Fecha aproximada de cierre del caso | ❌ No |
| **Archivos Adjuntos** | Componente (repetible) | Documentos del caso (sentencias anonimizadas, resoluciones) | ❌ No |
| **SEO** | Componente | Metadatos para la página del caso | ❌ No |

**🔑 Consejos de uso:**
- Estructura cada caso: Problema → Enfoque → Resultado
- Destaca logros concretos sin revelar información confidencial
- Usa imágenes abstractas o relacionadas con el tema legal
- Adjunta documentación legal anonimizada (sentencias, resoluciones)
- **IMPORTANTE**: Asegúrate de que todos los documentos adjuntos estén anonimizados
- Mantén 6-12 casos actualizados y representativos

---

### 5. 🏠 **Página de Inicio** (Single Type)

**Propósito**: Contenido de la página principal. Solo existe UNA instancia.

#### Campos:

| Campo | Tipo | Descripción | Obligatorio |
|-------|------|-------------|-------------|
| **Título Hero** | Texto corto | Título principal visible (máx. 100) | ✅ Sí |
| **Subtítulo Hero** | Texto | Eslogan/propuesta de valor (máx. 250) | ❌ No |
| **Texto Botón CTA** | Texto corto | Ej: "Solicita consulta gratuita" (máx. 50) | ❌ No |
| **Enlace Botón CTA** | Texto corto | URL del botón (ej: "/contacto") | ❌ No |
| **Imagen Hero** | Imagen | Imagen de fondo del hero (1920x1080px, JPG/WebP) | ❌ No |
| **Texto Introductorio** | Rich Text | Presentación del despacho (2-3 párrafos) | ❌ No |
| **Áreas Destacadas** | Relación | 3-6 áreas principales a mostrar | ❌ No |
| **Casos Destacados** | Relación | 2-4 casos de éxito representativos | ❌ No |
| **Artículos Destacados** | Relación | 3-6 artículos recientes o populares | ❌ No |
| **Abogados Destacados** | Relación | Abogados principales del despacho a mostrar | ❌ No |
| **SEO** | Componente | Metadatos para la página principal | ❌ No |

**🔑 Consejos de uso:**
- El título hero es lo primero que ven los visitantes: hazlo impactante
- Usa una imagen hero profesional que transmita confianza (1920x1080px)
- Selecciona contenido destacado que refleje tu expertise
- Destaca a los abogados fundadores o principales en "Abogados Destacados"
- Actualiza artículos destacados mensualmente
- El texto introductorio debe responder: ¿Por qué elegirte?

---

### 6. 📞 **Página de Contacto** (Single Type)

**Propósito**: Información de contacto del despacho. Solo existe UNA instancia.

#### Campos:

| Campo | Tipo | Descripción | Obligatorio |
|-------|------|-------------|-------------|
| **Texto Introductorio** | Rich Text | Bienvenida y disponibilidad (1-2 párrafos) | ❌ No |
| **Email** | Email | Email principal del despacho | ❌ No |
| **Teléfono** | Texto corto | Teléfono principal (formato: +34 91 234 56 78) | ❌ No |
| **WhatsApp** | Texto corto | Número de WhatsApp Business (con +34) | ❌ No |
| **Dirección** | Texto | Dirección completa con código postal | ❌ No |
| **Horario** | Texto | Horario de atención (incluye "cita previa") | ❌ No |
| **URL Mapa** | URL | Enlace de Google Maps (botón "Compartir") | ❌ No |
| **Código Mapa** | Texto | Iframe de Google Maps (para mapa integrado) | ❌ No |
| **Aviso Legal** | Rich Text | Información RGPD para formulario de contacto | ❌ No |
| **SEO** | Componente | Metadatos para la página de contacto | ❌ No |

**🔑 Consejos de uso:**
- Incluye todos los métodos de contacto disponibles
- El aviso legal RGPD es obligatorio por ley
- Para el mapa: Google Maps → Compartir → Insertar un mapa → Copiar HTML

---

### 7. ⚙️ **Configuración del Sitio** (Single Type)

**Propósito**: Ajustes globales del sitio web. Solo existe UNA instancia.

#### Campos Principales:

**Identidad:**
- **Nombre del Sitio**: Nombre del despacho
- **URL del Sitio**: URL completa (ej: https://tudespacho.com)
- **Descripción**: Descripción general del sitio
- **Logo**: Logotipo del despacho (PNG transparente)
- **Favicon**: Icono del navegador (32x32px)

**Contacto:**
- **Email de Contacto**: Email principal
- **Teléfono**: Teléfono del despacho
- **WhatsApp**: Número de WhatsApp
- **Dirección**: Dirección completa

**Redes Sociales:**
- LinkedIn, Twitter, Facebook, Instagram (URLs completas)

**Analytics y Tracking:**
- **Google Analytics ID**: Ej: G-XXXXXXXXXX
- **Google Tag Manager ID**: Ej: GTM-XXXXXXX
- **Meta Pixel ID**: Para ads de Facebook
- **Google Search Console**: Código de verificación

**Scripts Personalizados:**
- **Scripts en `<head>`**: Para códigos de verificación, etc.
- **Scripts antes de `</body>`**: Para chat widgets, etc.

**Textos Legales:**
- Aviso Legal, Política de Privacidad, Política de Cookies (Rich Text)

**🔑 Consejos de uso:**
- Configura Analytics desde el primer día para medir tráfico
- Incluye todos los textos legales (obligatorios por RGPD)
- Usa logo en formato PNG con fondo transparente

---

## 📎 Componente de Archivos Adjuntos

Componente reutilizable para adjuntar documentos con título y descripción. Disponible en:
- ✅ Artículos
- ✅ Casos de Experiencia
- ✅ Áreas de Práctica
- ✅ Perfiles de Abogados

### Campos:

| Campo | Tipo | Descripción | Obligatorio |
|-------|------|-------------|-------------|
| **Título** | Texto corto | Nombre descriptivo del archivo (máx. 200) | ✅ Sí |
| **Subtítulo** | Texto corto | Descripción adicional (ej: "PDF - 2.5 MB") | ❌ No |
| **Archivo** | Media | Cualquier tipo de archivo (PDF, Word, Excel, etc.) | ✅ Sí |

**🔑 Casos de uso:**
- **Artículos**: Modelos de contratos, guías descargables, legislación en PDF
- **Casos**: Sentencias anonimizadas, resoluciones judiciales, documentación legal
- **Áreas de Práctica**: FAQ en PDF, guías legales, normativa aplicable
- **Abogados**: Certificados profesionales, títulos académicos, publicaciones

**💡 Ventajas:**
- Aumenta el valor del contenido para los usuarios
- Mejora el tiempo de permanencia en el sitio
- Posiciona tu web como recurso de autoridad
- Los PDFs descargables generan confianza y profesionalidad

---

## 🔍 Componente SEO

Este componente aparece en casi todos los contenidos para optimizar posicionamiento.

### Campos:

| Campo | Descripción | Longitud |
|-------|-------------|----------|
| **Meta Título** | Título en resultados de Google | Máx. 70 caracteres |
| **Meta Descripción** | Descripción en resultados de Google | Máx. 160 caracteres |
| **Meta Robots** | Control de indexación (usar "index, follow") | - |
| **URL Canónica** | URL oficial para evitar duplicados | - |
| **OG Título** | Título al compartir en redes sociales | Máx. 70 caracteres |
| **OG Descripción** | Descripción al compartir en redes | Máx. 200 caracteres |
| **OG Imagen** | Imagen al compartir (1200x630px) | - |

**🔑 Consejos SEO:**
- Incluye palabras clave en título y descripción
- Haz títulos atractivos para aumentar clics
- Usa imágenes OG de calidad para compartir en redes
- Rellena SIEMPRE los campos SEO en contenido importante

---

## 🔐 API y Autenticación

### Acceso a la API

**API Base URL**: `http://localhost:1337/api`

**Documentación Swagger UI**: `http://localhost:1337/swagger`

### Generar Token de API

1. Admin Panel → **Settings** → **API Tokens**
2. Click **Create new API Token**
3. Configurar:
   - **Name**: Nombre descriptivo (ej: "Frontend App")
   - **Duration**: Unlimited
   - **Type**: Read-only / Full access / Custom
4. **Copiar el token** (solo se muestra una vez)

### Usar el Token

```bash
curl -X GET http://localhost:1337/api/articles \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

En Swagger UI:
1. Click **Authorize** 🔓
2. Pegar token
3. Click **Authorize**
4. Ahora todos los endpoints usarán el token automáticamente
---

## 🆘 Soporte y Recursos

- **Documentación Oficial Strapi**: https://docs.strapi.io
- **Panel Admin**: http://localhost:1337/admin
- **API Documentation**: http://localhost:1337/swagger

### Comandos Docker (Opcional)

```bash
# Iniciar con Docker
npm run docker:dev

# Detener Docker
npm run docker:dev:down

# Ver logs
npm run docker:logs
```