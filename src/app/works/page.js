import React from 'react'
import { pageMetadata } from '@/utlits/data/site'
import Portfolio from '../../components/sections/portfolio'

export const metadata = pageMetadata({
    title: 'Projets',
    description:
        "Projets de Daniel Vale, Software Engineer : développement web, UI/UX, branding et stratégie digitale pour Breitling, la RTS, Swisscom, Yuh et d'autres.",
    path: '/works/',
})

const Works = () => {
    return (
        <>
            <Portfolio className={"innerpage-single-area"} headingAs="h1" />
        </>
    )
}

export default Works