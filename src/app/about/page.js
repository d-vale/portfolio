import React from 'react'
import { pageMetadata } from '@/utlits/data/site'
import Summery from '@/components/sections/summery'
import Resume from '@/components/sections/resume'
import Distinctions from '@/components/sections/distinctions'

export const metadata = pageMetadata({
    title: 'À propos',
    description:
        "Parcours de Daniel Vale, Software Engineer : CFC de médiamaticien chez Swisscom, bachelor en ingénierie des médias à la HEIG-VD et expériences en Suisse romande.",
    path: '/about/',
})

const About = () => {
    return (
        <>
            <Summery />
            <Resume />
            <Distinctions />
           
        </>
    )
}

export default About