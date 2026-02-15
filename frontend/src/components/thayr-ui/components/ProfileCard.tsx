import { useState } from 'react';

export interface ProfileCardField {
    label: string;
    value: string;
    top?: string | number;
    left?: string | number;
    color?: string;
    bold?: boolean;
}

export interface ProfileCardProps {
    title: string;
    name: string;
    image?: string;
    logo?: string;
    fields: ProfileCardField[];
    details?: { label: string; value: string }[];
    primaryColor?: string;
    frontBackgroundImage?: string;
    backBackgroundImage?: string;
}

export function ProfileCard({
    title,
    name,
    image,
    logo,
    fields,
    details,
    primaryColor = 'var(--tui-primary, #c32228)',
    frontBackgroundImage,
    backBackgroundImage
}: ProfileCardProps) {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            onClick={() => setIsFlipped(!isFlipped)}
            style={{
                width: '100%',
                maxWidth: '450px',
                aspectRatio: '1.58', // Standard ID card ratio
                perspective: '1000px',
                cursor: 'pointer',
                margin: '0 auto'
            }}
        >
            <div style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)'
            }}>
                {/* Front Side */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    backfaceVisibility: 'hidden',
                    background: '#fff',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    border: '1px solid var(--tui-border, #eee)'
                }}>
                    {frontBackgroundImage && (
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundImage: `url(${frontBackgroundImage})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            zIndex: 0
                        }} />
                    )}

                    <div style={{ position: 'relative', zIndex: 1, padding: '20px', height: '100%', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                            <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: '900', color: primaryColor, letterSpacing: '1px' }}>{title}</h2>
                            {logo && <img src={logo} alt="Logo" style={{ height: '30px' }} />}
                        </div>

                        <div style={{ display: 'flex', gap: '20px', flex: 1 }}>
                            {image && (
                                <div style={{
                                    width: '100px',
                                    height: '120px',
                                    borderRadius: '12px',
                                    overflow: 'hidden',
                                    background: '#f8fafc',
                                    border: `2px solid ${primaryColor}`,
                                    flexShrink: 0
                                }}>
                                    <img src={image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={name} />
                                </div>
                            )}

                            <div style={{ flex: 1, paddingTop: '10px' }}>
                                <div style={{
                                    fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
                                    fontWeight: '900',
                                    color: primaryColor,
                                    marginBottom: '15px',
                                    textTransform: 'uppercase'
                                }}>
                                    {name}
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                    {fields.map((field, idx) => (
                                        <div key={idx}>
                                            <div style={{ fontSize: '0.65rem', fontWeight: 'bold', color: '#94a3b8', textTransform: 'uppercase' }}>{field.label}</div>
                                            <div style={{ fontSize: '0.85rem', fontWeight: '700', color: field.color || '#1e293b' }}>{field.value}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Back Side */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    backfaceVisibility: 'hidden',
                    background: '#fff',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    transform: 'rotateY(180deg)',
                    display: 'flex',
                    flexDirection: 'column',
                    border: '1px solid var(--tui-border, #eee)'
                }}>
                    {backBackgroundImage && (
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundImage: `url(${backBackgroundImage})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            zIndex: 0
                        }} />
                    )}

                    <div style={{ position: 'relative', zIndex: 1, padding: '25px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        {details && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                {details.map((detail, idx) => (
                                    <div key={idx} style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#94a3b8', textTransform: 'uppercase' }}>{detail.label}</div>
                                        <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1e293b' }}>{detail.value}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        <div style={{ marginTop: 'auto', textAlign: 'center', fontSize: '0.7rem', color: '#94a3b8' }}>
                            Toque para ver a frente
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
