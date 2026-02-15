import React from 'react';

export interface AuthPageProps {
    title: string;
    subtitle?: string;
    logo?: string;
    children: React.ReactNode;
    footer?: React.ReactNode;
    backgroundImage?: string;
    brandGradient?: string;
    brandTitle?: string;
    brandSubtitle?: string;
}

export function AuthPage({
    title,
    subtitle,
    logo,
    children,
    footer,
    backgroundImage,
    brandGradient = 'linear-gradient(135deg, var(--tui-primary, #ff7322) 0%, #d15000 100%)',
    brandTitle = 'Admin System',
    brandSubtitle
}: AuthPageProps) {
    return (
        <div style={{
            minHeight: '100vh',
            background: '#f5f7fa',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
        }}>
            <div style={{
                maxWidth: '900px',
                width: '100%',
                display: 'flex',
                background: '#fff',
                borderRadius: '0px',
                overflow: 'hidden',
                boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                minHeight: '550px'
            }}>
                {/* Brand Side - Hidden on Mobile naturally via CSS if needed, but here simple flex wrap support */}
                <div style={{
                    flex: '1 1 350px',
                    background: brandGradient,
                    padding: '40px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    textAlign: 'center',
                    position: 'relative'
                }}>
                    {backgroundImage && (
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundImage: `url(${backgroundImage})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            opacity: 0.1
                        }} />
                    )}

                    <div style={{ position: 'relative', zIndex: 1, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        {logo && (
                            <img
                                src={logo}
                                alt="Logo"
                                style={{
                                    width: '140px',
                                    marginBottom: '25px',
                                    borderRadius: '0px',
                                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                                }}
                            />
                        )}
                        <h1 style={{
                            fontSize: '2rem',
                            fontWeight: '900',
                            marginBottom: '10px',
                            textTransform: 'uppercase',
                            fontFamily: 'var(--tui-font-primary)'
                        }}>
                            {brandTitle}
                        </h1>
                        {brandSubtitle && (
                            <p style={{ opacity: 0.9, fontSize: '1.1rem' }}>{brandSubtitle}</p>
                        )}
                    </div>
                </div>

                {/* Form Side */}
                <div style={{
                    flex: '1 1 450px',
                    padding: '50px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                }}>
                    <div style={{ marginBottom: '30px' }}>
                        <h2 style={{
                            color: '#111',
                            marginBottom: '8px',
                            fontWeight: '800',
                            fontSize: '1.8rem',
                            fontFamily: 'var(--tui-font-primary)'
                        }}>
                            {title}
                        </h2>
                        {subtitle && (
                            <p style={{ color: '#666', fontSize: '1rem' }}>{subtitle}</p>
                        )}
                    </div>

                    {children}

                    {footer && (
                        <div style={{ marginTop: '30px', textAlign: 'center' }}>
                            {footer}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
