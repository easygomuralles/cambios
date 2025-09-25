// Archivo: src/blocks/ContentAndFeaturesBlock/config.ts (ejemplo)

import type { Block } from 'payload'

export const ContentAndFeaturesBlock: Block = {
  slug: 'content-and-features',
  labels: {
    singular: 'Contenido y Características',
    plural: 'Contenidos y Características',
  },
  fields: [
    {
      name: 'headline', // Para "Tu asistente contable"
      label: 'Título Principal',
      type: 'text',
      required: true,
    },
    {
      name: 'animatedText', // Para la parte animada "que no se equivoca"
      label: 'Texto Animado (Rotatorio)',
      type: 'text',
      required: true,
    },
    {
      name: 'logo', // Para el logo de "logospark.png"
      label: 'Logo',
      type: 'upload',
      relationTo: 'media', // Asumiendo que tienes una colección 'media'
      required: false,
    },
    {
      name: 'mainImage', // Para la imagen de "fotosparkpage-02.png"
      label: 'Imagen Principal',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'description', // Para "Descarga o encuentra tus archivos..."
      label: 'Descripción del Producto',
      type: 'textarea',
    },
    // Sección de Características
    {
      name: 'featuresTitle', // Para "Garantía y control total"
      label: 'Título de la Sección de Características',
      type: 'text',
      required: true,
    },
    {
      name: 'featuresList', // Para la lista de íconos/texto
      label: 'Lista de Características',
      type: 'array',
      minRows: 1,
      fields: [
        {
          name: 'text',
          label: 'Texto de la Característica',
          type: 'text',
          required: true,
        },
        // Opcionalmente, puedes añadir un campo para el icono si usas iconos personalizados
      ],
    },
    // Botón de Llamada a la Acción (CTA)
    {
      name: 'ctaButton',
      type: 'group',
      label: 'Botón de Llamada a la Acción',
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
    },
  ],
}