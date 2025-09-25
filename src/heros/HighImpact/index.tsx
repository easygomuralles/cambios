'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import React, { useEffect } from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

export const HighImpactHero: React.FC<Page['hero']> = ({
  headline,
  animatedText,
  logo,
  mainImage,
  description,
  featuresIcon,
  featuresTitle,
  featuresList,
  ctaButton,
}) => {
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme('dark')
  }, [setHeaderTheme])

  return (
    <div className="relative -mt-[10.4rem] flex flex-col md:flex-row items-center justify-center text-white" data-theme="dark">
      {/* Columna Izquierda */}
      <div className="container mb-8 z-10 relative flex flex-col gap-6 max-w-xl">
        {/* Logo */}
        {typeof logo === 'object' && logo && (
          <div className="mb-4 flex justify-center">
            <Media resource={logo} imgClassName="h-16 w-auto" />
          </div>
        )}
        {/* Título Fijo */}
        <h1 className="text-3xl font-bold text-center mb-2">{headline}</h1>
        {/* Texto Animado */}
        <h2 className="text-xl font-semibold text-center mb-4 animate-pulse">{animatedText}</h2>
        {/* Descripción */}
        {description && <p className="text-center mb-4 text-lg">{description}</p>}
        {/* Botón CTA */}
        {ctaButton && (
          <div className="flex justify-center mb-4">
            <a href={ctaButton.link} className="px-6 py-2 bg-primary text-white rounded shadow hover:bg-primary-dark transition">
              {ctaButton.text}
            </a>
          </div>
        )}
      </div>
      {/* Columna Derecha: Imagen principal */}
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        {typeof mainImage === 'object' && mainImage && (
          <Media resource={mainImage} imgClassName="object-contain max-h-[300px]" />
        )}
        {/* Características */}
        <div className="mt-8 w-full max-w-md">
          {featuresIcon && typeof featuresIcon === 'object' && (
            <div className="flex justify-center mb-2">
              <Media resource={featuresIcon} imgClassName="h-12 w-auto" />
            </div>
          )}
          {featuresTitle && <h3 className="text-lg font-bold text-center mb-2">{featuresTitle}</h3>}
          {Array.isArray(featuresList) && featuresList.length > 0 && (
            <ul className="list-none flex flex-col gap-2 mb-4">
              {featuresList.map((feature, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="inline-block w-4 h-4 bg-green-500 rounded-full" />
                  <span>{feature.text}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
