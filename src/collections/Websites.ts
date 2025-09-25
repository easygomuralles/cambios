import { CollectionConfig } from 'payload';
import { slugField } from '@/fields/slug';

export const Websites: CollectionConfig = {
  slug: 'websites',
  labels: {
    singular: 'Website',
    plural: 'Websites',
  },
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Título principal',
    },
    {
      name: 'subtitle',
      type: 'text',
      required: false,
      label: 'Subtítulo',
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
      label: 'Fecha de publicación',
    },
    ...slugField(),
    // Imagen de fondo del contenedor principal
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Imagen de fondo',
      required: false,
    },
    // Imagen del costado (lado izquierdo)
    {
      name: 'sideImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Imagen del costado',
      required: false,
    },
    // Campos del formulario
    {
      name: 'form',
      type: 'group',
      label: 'Formulario de contacto',
      fields: [
        {
          name: 'nameLabel',
          type: 'text',
          label: 'Label: Nombre y apellido',
          defaultValue: 'Nombre y apellido',
        },
        {
          name: 'companyLabel',
          type: 'text',
          label: 'Label: Nombre de la empresa',
          defaultValue: 'Nombre de la empresa',
        },
        {
          name: 'phoneLabel',
          type: 'text',
          label: 'Label: Número de teléfono a contactar',
          defaultValue: 'Número de teléfono a contactar',
        },
        {
          name: 'emailLabel',
          type: 'text',
          label: 'Label: Email',
          defaultValue: 'Email',
        },
        {
          name: 'productLabel',
          type: 'text',
          label: 'Label: Producto Prometheus que te interesó',
          defaultValue: 'Producto Prometheus que te interesó',
        },
        {
          name: 'productOptions',
          type: 'array',
          label: 'Opciones de producto',
          minRows: 1,
          fields: [
            {
              name: 'option',
              type: 'text',
              label: 'Opción',
            },
          ],
          defaultValue: [
            { option: 'flamerly' },
            { option: 'spark' },
            { option: 'file' },
            { option: 'ignition' },
            { option: 'Selecciona producto' },
          ],
        },
        {
          name: 'submitLabel',
          type: 'text',
          label: 'Texto del botón Enviar',
          defaultValue: 'Enviar',
        },
      ],
    },
    // Puedes agregar más campos según lo que necesites
  ],
};
