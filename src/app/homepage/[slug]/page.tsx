import { notFound } from 'next/navigation';
import React from 'react';
import '../pag.css';

// Ajusta la URL de tu API según tu entorno
const API_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL || 'http://localhost:3000/api';

async function getHomepageBySlug(slug: string) {
  const res = await fetch(`${API_URL}/homepage?where[slug][equals]=${slug}`);
  if (!res.ok) return null;
  const data = await res.json();
  return data?.docs?.[0] || null;
}

export default async function HomepagePage({ params }: { params: { slug: string } }) {
  const homepage = await getHomepageBySlug(params.slug);
  if (!homepage) return notFound();

  return (
    <main className="website-section container mx-auto py-8">
      <h1>{homepage.title}</h1>
      {homepage.subtitle && <h2 className="text-lg">{homepage.subtitle}</h2>}
      {homepage.image && (
        <img src={homepage.image.url} alt={homepage.title} className="mb-4 max-w-full h-auto" />
      )}
      <p className="text-gray-500 mt-8">Publicado: {homepage.publishedAt ? new Date(homepage.publishedAt).toLocaleDateString() : 'Sin fecha'}</p>
    </main>
  );
}
