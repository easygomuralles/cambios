// Archivo: src/app/[slug]/page.tsx (o donde se encuentre este código)

import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload, type RequiredDataFromCollectionSlug } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import { homeStatic } from '@/endpoints/seed/home-static'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RenderHero } from '@/heros/RenderHero'
import { generateMeta } from '@/utilities/generateMeta'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'


export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const pages = await payload.find({
    collection: 'pages',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = pages.docs
    ?.filter((doc) => {
      return doc.slug !== 'home'
    })
    .map(({ slug }) => {
      return { slug }
    })

  return params
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

const queryWebsiteBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'websites',
    draft,
    limit: 1,
    depth: 1,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: {
        equals: slug,
      },
    },
  })
  return result.docs?.[0] || null
})

export default async function Page({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = 'home' } = await paramsPromise
  const url = '/' + slug

  let page: RequiredDataFromCollectionSlug<'pages'> | null = await queryPageBySlug({ slug })
  let website: any = null

  // Remove this code once your website is seeded
  if (!page && slug === 'home') {
    page = homeStatic
  }

  if (!page) {
    // Si no hay page, busca en websites
    website = await queryWebsiteBySlug({ slug })
    if (!website) {
      return <PayloadRedirects url={url} />
    }
    // Renderizado para Website
    return (
      <>
        {/* Títulos principales arriba, fuera del fondo */}
        <div className="w-full flex flex-col items-center mt-12 mb-8">
          <h1 className="text-4xl font-bold mb-2 text-white text-center">{website.title}</h1>
          {website.subtitle && <h2 className="text-2xl mb-4 text-white text-center">{website.subtitle}</h2>}
        </div>
        <article className="pt-16 pb-24 min-h-screen relative overflow-hidden">
          {/* Video de fondo */}
          {website.video && website.video.url && (
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover z-0"
              style={{ pointerEvents: 'none' }}
              src={website.video.url}
            />
          )}
          {/* Imagen de fondo si no hay video */}
          {!website.video?.url && website.backgroundImage?.url && (
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center z-0"
              style={{ backgroundImage: `url(${website.backgroundImage.url})` }}
            />
          )}
          {/* Contenido principal */}
          <main className="relative z-10 flex flex-col md:flex-row gap-8 items-center bg-black/60 rounded-2xl max-w-4xl mx-auto p-8">
            {/* Imagen del costado */}
            {website.sideImage && website.sideImage.url && (
              <div className="w-full md:w-1/2 flex justify-center">
                <img src={website.sideImage.url} alt={website.title} className="rounded-lg max-w-xs md:max-w-md h-auto" />
              </div>
            )}
            {/* Formulario */}
            <div className="w-full md:w-1/2">
              <form className="flex flex-col gap-4">
                <label className="text-white">
                  {website.form?.nameLabel}
                  <input type="text" className="w-full p-2 rounded border mt-1 bg-black/60 text-white" placeholder={website.form?.nameLabel} />
                </label>
                <label className="text-white">
                  {website.form?.companyLabel}
                  <input type="text" className="w-full p-2 rounded border mt-1 bg-black/60 text-white" placeholder={website.form?.companyLabel} />
                </label>
                <div className="flex gap-2">
                  <label className="flex-1 text-white">
                    {website.form?.phoneLabel}
                    <input type="tel" className="w-full p-2 rounded border mt-1 bg-black/60 text-white" placeholder={website.form?.phoneLabel} />
                  </label>
                  <label className="flex-1 text-white">
                    {website.form?.emailLabel}
                    <input type="email" className="w-full p-2 rounded border mt-1 bg-black/60 text-white" placeholder={website.form?.emailLabel} />
                  </label>
                </div>
                <label className="text-white">
                  {website.form?.productLabel}
                  <select className="w-full p-2 rounded border mt-1 bg-black/60 text-white">
                    {website.form?.productOptions?.map((opt: any, i: number) => (
                      <option key={i} value={opt.option}>{opt.option}</option>
                    ))}
                  </select>
                </label>
                <button type="submit" className="w-full bg-white text-black font-bold py-2 rounded mt-4">
                  {website.form?.submitLabel || 'Enviar'}
                </button>
              </form>
              <p className="text-gray-300 mt-4">Publicado: {website.publishedAt ? new Date(website.publishedAt).toLocaleDateString() : 'Sin fecha'}</p>
            </div>
          </main>
        </article>
      </>
    )
  }

  const { hero, layout } = page
  return (
    <article className="pt-16 pb-24">
      <PageClient />
      <PayloadRedirects disableNotFound url={url} />
      {draft && <LivePreviewListener />}
      <RenderHero {...hero} />
      <RenderBlocks blocks={layout} />
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = 'home' } = await paramsPromise
  let page = await queryPageBySlug({ slug })
  if (!page) {
    // Si no hay page, busca en websites
    const website = await queryWebsiteBySlug({ slug })
    if (website) {
      return {
        title: website.title,
        description: typeof website.content === 'string' ? website.content.slice(0, 160) : website.title,
      }
    }
  }
  return generateMeta({ doc: page })
}

const queryPageBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
    draft,
    limit: 1,
    // **********************************************
    // 💡 CAMBIO CLAVE: Se agrega depth: 1 aquí
    // Esto asegura que las relaciones (como las imágenes del Hero) se pueblen.
    // **********************************************
    depth: 1,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})