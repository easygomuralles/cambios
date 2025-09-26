import { CollectionConfig } from 'payload';

const homepage: CollectionConfig = {
  slug: 'homepage', 
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'subtitle',
      type: 'text',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
  ],
};

export default homepage;
