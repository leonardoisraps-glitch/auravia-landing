
# Auravia Landing Page MVP

Landing page responsive para Auravia - Agencia especializada en captación de clientes para salones y clínicas estéticas en España mediante campañas en redes sociales + automatizaciones con IA.

## 🎯 Características

### Diseño y UX
- **Diseño responsive**: Mobile-first, optimizado para todos los dispositivos
- **UI moderna**: Basada en principios de conversión con llamadas a la acción prominentes
- **Paleta de colores profesional**: Azules corporativos con acentos en dorado
- **Tipografía**: Inter para máxima legibilidad
- **Animaciones suaves**: Efectos de scroll y hover para mejor experiencia

### Secciones Implementadas
1. **Header con navegación fija**
   - Logo Auravia
   - Menú: Servicios, Precios, Garantía, Contacto
   - Navegación mobile con hamburger menu

2. **Hero Section impactante**
   - Headline orientado a resultados
   - Estadísticas destacadas (200% más citas, IA 24/7, etc.)
   - CTA principal prominente
   - Imagen de fondo: salón moderno de alta calidad

3. **Sección de Valor (3 pilares)**
   - **Más Citas Automáticas**: IA conversacional 24/7
   - **Menos Trabajo Operativo**: Gestión 100% externalizada  
   - **ROI Medible**: Dashboard en tiempo real + garantías
   - Iconos personalizados y features detalladas

4. **Pricing Strip**
   - **Basic (500€/mes)**: Campañas básicas + IA simple
   - **Growth (600€/mes)**: Plan más popular con features avanzadas
   - **Premium (700€/mes)**: Todo incluido + garantía total
   - Garantía destacada: "1er mes gratis si no cumplimos"

5. **Formulario de Captura RGPD-compliant**
   - Campos requeridos: nombre, teléfono, email, ciudad, tipo de negocio
   - Dropdown específico para sector estético
   - Checkboxes de consentimiento con texto legal apropiado
   - Validación en tiempo real y formateo automático

6. **Footer completo**
   - Enlaces a servicios y información legal
   - Datos de contacto
   - Enlaces sociales (LinkedIn, Instagram)

### Funcionalidades Técnicas

#### Tracking e Integración
- **Google Tag Manager** - Preparado con container
- **Facebook/Meta Pixel** - Implementado para retargeting
- **Google Analytics 4** - Configurado para métricas detalladas
- **Event Tracking** - CTAs, scroll depth, tiempo en página, conversiones

#### JavaScript Avanzado
- **Navegación suave** entre secciones
- **Header dinámico** que cambia con el scroll
- **Validación de formulario** en tiempo real
- **Formateo automático** de números de teléfono españoles
- **Animaciones al scroll** con Intersection Observer
- **Sistema de tracking** completo de eventos

#### Optimización y Performance
- **Código semántico HTML5**
- **CSS optimizado** con variables CSS y mobile-first
- **Imágenes optimizadas** desde CDN
- **Carga asíncrona** de scripts de tracking
- **Compresión y minificación** lista para producción

## 🚀 Instrucciones de Despliegue

### Archivos de Producción
La landing page está lista para despliegue con la siguiente estructura:
```
auravia_landing/
├── index.html              # Página principal
├── css/
│   └── styles.css          # Estilos principales
├── js/
│   └── script.js           # JavaScript funcional
└── README.md              # Este archivo
```

### Configuración de Tracking (REQUERIDA antes del despliegue)

1. **Google Tag Manager**
   - Reemplazar `GTM-XXXXXXX` en index.html con tu Container ID
   - Configurar triggers para events personalizados

2. **Facebook/Meta Pixel**
   - Reemplazar `YOUR_PIXEL_ID` con tu Pixel ID real
   - Verificar eventos de conversión

3. **Google Analytics 4**
   - Reemplazar `G-XXXXXXXXX` con tu Measurement ID
   - Configurar goals para conversiones

### Opciones de Despliegue

#### Opción 1: Hosting Estático (Recomendado)
- **Netlify, Vercel, GitHub Pages**
- Subir archivos directamente
- SSL automático incluido
- CDN global

#### Opción 2: Servidor Web Tradicional
- Apache/Nginx
- Subir archivos al directorio público
- Configurar SSL (Let's Encrypt)

#### Opción 3: WordPress (si necesitas CMS)
- Crear página personalizada
- Copiar HTML como template
- Integrar CSS y JS como assets

### Configuraciones Adicionales Recomendadas

#### 1. Webhook del Formulario
Actualizar función `submitFormData()` en `js/script.js`:
```javascript
const response = await fetch('TU_WEBHOOK_URL', {
    method: 'POST',
    body: formData
});
```

#### 2. Email Marketing
Integrar con:
- Mailchimp
- ActiveCampaign  
- HubSpot
- GetResponse

#### 3. CRM Integration
Conectar leads a:
- Pipedrive
- Salesforce
- Zoho CRM

#### 4. Automations
- Zapier workflows
- Respuestas automáticas por email
- Notificaciones a WhatsApp

### SEO y Performance (Ya Optimizado)

✅ **Meta tags** completos con keywords del sector
✅ **Structured data** lista para implementar
✅ **Core Web Vitals** optimizados
✅ **Accesibilidad WCAG** nivel AA
✅ **Semantic HTML** para mejor SEO

## 🎨 Assets y Recursos

### Imágenes Incluidas (CDN)
- Hero: Salón moderno elegante (2752x1536)
- Iconos de valor: IA, gestión, ROI (1024x1024 c/u)
- Dashboard de resultados (2368x1792)
- Profesional del sector (1792x2368)
- Logo Auravia (desde presentación proporcionada)

### Paleta de Colores
- **Primario**: #2563eb (Azul profesional)
- **Acento**: #f59e0b (Dorado premium)
- **Neutros**: Escala de grises optimizada
- **Estados**: Success, error, warning

### Tipografía
- **Principal**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Fallback**: -apple-system, BlinkMacSystemFont, Segoe UI

## 📊 Métricas y Conversión

### KPIs a Monitorear
- **Tasa de conversión** del formulario
- **Tiempo en página** promedio
- **Scroll depth** por sección
- **CTR** de botones principales
- **Fuentes de tráfico** más efectivas
- **Dispositivos** con mejor conversión

### A/B Testing Recomendado
- Headlines del hero
- Textos de CTAs
- Estructura de precios
- Orden de features de valor
- Colores de botones

## 🚨 Consideraciones Legales

### RGPD Compliance
✅ **Consentimiento explícito** para tratamiento de datos
✅ **Opt-in separado** para marketing
✅ **Enlaces a políticas** de privacidad
✅ **Derechos del usuario** claramente explicados

### Disclaimer Legal
- Crear páginas legales faltantes (Aviso Legal, Privacidad, Términos)
- Actualizar datos de contacto reales
- Verificar claims de garantía con legal

## 📞 Soporte y Mantenimiento

### Updates Recomendados
- **Testimonials** de clientes reales
- **Casos de estudio** específicos del sector
- **Blog** para contenido SEO
- **Chat widget** para support inmediato

### Optimizaciones Futuras
- **Variantes de landing** por source de tráfico
- **Personalización** basada en localización
- **Exit-intent popups** para recuperar leads
- **Retargeting pixels** específicos por interés

---

## 🎯 Conclusión

Esta landing page está diseñada específicamente para convertir visitantes en leads cualificados para Auravia. Combina un diseño atractivo orientado al sector estético español con funcionalidades técnicas avanzadas de tracking y conversión.

**Next Steps:**
1. Configurar tracking IDs
2. Conectar webhook del formulario
3. Desplegar en hosting elegido
4. Configurar campañas de tráfico
5. Monitorear y optimizar conversión

Para soporte técnico o modificaciones adicionales, contactar al desarrollador.
