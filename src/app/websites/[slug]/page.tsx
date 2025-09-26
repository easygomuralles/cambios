import { notFound } from 'next/navigation';
import React from 'react';
import '../pag.css';

// Ajusta la URL de tu API según tu entorno
const API_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL || 'http://localhost:3000/api';

async function getWebsiteBySlug(slug: string) {
  const res = await fetch(`${API_URL}/websites?where[slug][equals]=${slug}`);
  if (!res.ok) return null;
  const data = await res.json();
  return data?.docs?.[0] || null;
}

export default async function WebsitePage({ params }: { params: { slug: string } }) {
  const website = await getWebsiteBySlug(params.slug);
  if (!website) return notFound();

  return (
    <main className="website-section container mx-auto py-8">
      <h1>{website.title}</h1>
      {website.image && (
        <img src={website.image.url} alt={website.title} className="mb-4 max-w-full h-auto" />
      )}
      <article dangerouslySetInnerHTML={{ __html: website.content?.root || '' }} />
      <p className="text-gray-500 mt-8">Publicado: {website.publishedAt ? new Date(website.publishedAt).toLocaleDateString() : 'Sin fecha'}</p>
    </main>
  );
}
