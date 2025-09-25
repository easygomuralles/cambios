// Archivo: src/heros/config.ts

import type { Field } from 'payload'

// Definición de las características (los items con el ícono de check)
const FeaturesList: Field = {
  name: 'featuresList',
  label: 'Lista de Características (Garantía y Control)',
  type: 'array',
  minRows: 1,
  fields: [
    {
      name: 'text',
      label: 'Texto de la Característica',
      type: 'text',
      required: true,
    },
    // Opcional: Si quieres cambiar el icono, podrías añadir un campo aquí.
    // name: 'icon',
    // label: 'Clase de Icono',
    // type: 'text',
    // defaultValue: 'fas fa-check', 
  ],
}

// Definición del Botón CTA
const CTAButton: Field = {
  name: 'ctaButton',
  type: 'group',
  label: 'Botón de Llamada a la Acción (CTA)',
  fields: [
    {
      name: 'text',
      label: 'Texto del Botón',
      type: 'text',
      required: true,
      defaultValue: 'Probar Demo',
    },
    {
      name: 'link',
      label: 'Enlace del Botón',
      type: 'text',
      required: true,
      defaultValue: 'https://innovacion.ai/formulario-ventas/',
    },
  ],
}

// ----------------------------------------------------------------------
// El campo 'hero' principal, que será un 'group'
// ----------------------------------------------------------------------

export const hero: Field = {
  name: 'hero',
  label: 'Configuración de la Cabecera / Hero',
  type: 'group',
  fields: [
    // --- Selección de tipo de Hero ---
    {
      name: 'backgroundImage',
      label: 'Imagen de fondo del Hero',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
    {
      name: 'type',
      label: 'Tipo de Hero',
      type: 'select',
      required: true,
      defaultValue: 'highImpact',
      options: [
        { label: 'Alto Impacto', value: 'highImpact' },
        { label: 'Medio Impacto', value: 'mediumImpact' },
        { label: 'Bajo Impacto', value: 'lowImpact' },
        { label: 'Ninguno', value: 'none' },
      ],
    },
    // --- COLUMNA IZQUIERDA (Texto principal y Contenido) ---
    {
      name: 'secondaryTitleColor',
      label: 'Color del Título Secundario',
      type: 'text',
      admin: {
        description: 'Color en formato hexadecimal, ej: #FFA500',
      },
      required: false,
    },
    {
      name: 'headline', // "Tu asistente contable"
      label: '1. Título Fijo',
      type: 'text',
      required: true,
    },
    {
      name: 'animatedText', // "que no se equivoca"
      label: '2. Texto Animado (Rotatorio)',
      type: 'text',
      required: true,
    },
    {
      name: 'logo', // logospark.png
      label: '3. Logo Principal',
      type: 'upload',
      relationTo: 'media', // Asume que 'media' es tu colección de medios
      required: false,
    },
    {
      name: 'mainImage', // fotosparkpage-02.png
      label: '4. Imagen Central del Hero',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'description', // "Descarga o encuentra tus archivos..."
      label: '5. Descripción del Producto',
      type: 'textarea',
    },
    
    // --- COLUMNA DERECHA (Características y Botón) ---
    
    // Campo para el icono de la columna derecha (el SVG del escudo)
    {
        name: 'featuresIcon',
        label: '6. Ícono de la Sección de Características',
        type: 'upload',
        relationTo: 'media',
        required: false,
    },
    {
      name: 'featuresTitle', // "Garantía y control total"
      label: '7. Título de la Sección de Características',
      type: 'text',
      required: true,
    },
    
    // Lista de Características (sub-campos definidos arriba)
    FeaturesList,
    
    // Botón de Llamada a la Acción (sub-campos definidos arriba)
    CTAButton,
  ],
}