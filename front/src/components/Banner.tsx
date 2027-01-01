interface BannerProps {
    src?: string;
    alt?: string;
}

export function Banner({
    src = "/imgs/banner.jpg",
    alt = "مطعم ومقهى أرابيسك - Arabesc Restaurant & Cafe",
}: BannerProps) {
    return (
        <header className="relative w-full bg-black overflow-hidden">
            <img
                src={src}
                alt={alt}
                className="w-full object-cover object-center block"
                loading="eager"
            />
        </header>
    );
}
