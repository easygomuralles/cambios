import React from 'react';
import type { Page } from '@/payload-types';
import { Media } from '@/components/Media';
import styles from './LowImpactHero.module.css';

export const LowImpactHero: React.FC<Page['hero']> = ({
    headline,
    animatedText,
    logo,
    mainImage,
    description,
    featuresIcon,
    featuresTitle,
    featuresList,
    ctaButton,
    backgroundImage,
    secondaryTitleColor,
}) => {

    // Obtener la URL de la imagen de fondo si existe
    let bgUrl = '';
    if (backgroundImage && typeof backgroundImage === 'object' && 'url' in backgroundImage && backgroundImage.url) {
        bgUrl = backgroundImage.url;
    }

    // Estilos dinámicos para el fondo y color del título secundario
    const dynamicStyles: React.CSSProperties = {
        background: bgUrl ? `url(${bgUrl}) center/cover no-repeat` : undefined,
        ['--secondary-title-color' as any]: secondaryTitleColor || '#fff',
    };

    return (
        <div className={styles.lowImpactHeroBg} style={dynamicStyles}>
            {/* TÍTULO PRINCIPAL */}
            <div className={styles.heroTitle}>{headline}</div>

            {/* TÍTULO SECUNDARIO */}
            <div className={styles.secondaryTitle}>{animatedText}</div>

            {/* LOGO IGNITION */}
            <div className={styles.logoIgnitionCenter}>
                {logo && typeof logo === 'object' && (
                    <Media resource={logo} imgClassName={styles.imagenIgnition} />
                )}
            </div>

            {/* TEXTO DE DESCRIPCIÓN */}
            {description && (
                <div className={styles.descriptionContainer}>
                    <div className={styles.descriptionText}>
                        {description}
                    </div>
                </div>
            )}

            {/* CONTENEDOR PRINCIPAL DE IMAGEN y TARJETA */}
            <div className={styles.lowImpactHeroLayout}>
                <div className={styles.imagenesContenedor}>
                    {mainImage && typeof mainImage === 'object' && (
                        <Media
                            resource={mainImage}
                            imgClassName={styles.imagenPrincipal}
                            imageSize={mainImage.displaySize || 'normal'}
                        />
                    )}
                </div>

                <div className={styles.featuresCard}>
                    {featuresIcon && typeof featuresIcon === 'object' && (
                        <Media resource={featuresIcon} imgClassName={styles.featuresIcon} />
                    )}
                    {featuresTitle && (
                        <div className={styles.featuresTitle}>{featuresTitle}</div>
                    )}
                    {Array.isArray(featuresList) && featuresList.length > 0 && (
                        <ul className={styles.featuresList}>
                            {featuresList.map((feature, i) => (
                                <li key={i} className={styles.featureItem}>
                                    <span>✔</span> {feature.text}
                                </li>
                            ))}
                        </ul>
                    )}
                    {ctaButton && (
                        <a href={ctaButton.link} className={styles.ctaButton}>
                            {ctaButton.text}
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};
