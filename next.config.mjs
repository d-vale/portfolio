import { deviceSizes, imageSizes } from './scripts/image-widths.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    images: {
        // Variantes WebP pré-générées (scripts/optimize-images.mjs, lancé en prebuild)
        loaderFile: './src/lib/imageLoader.js',
        deviceSizes,
        imageSizes,
        qualities: [75],
    },
    trailingSlash: true,
    experimental: {
        agentUpgrade: 'security',
    },
};

export default nextConfig;
