import React from 'react'
import Header from './components/header'
import Navar1 from './components/navar1'
import Hero from './components/hero'
import CardHome from './components/Card/CardHome'
import CardHomePart2 from './components/Card/CardHomePart2'
import CardHomePart3 from './components/Card/CardHomePart3'
import ShopIcons from './components/ShopIcon/ShopIcons'
import Slider from './Slider/Slider'

export default function page() {
    return (
        <>
            <Header />
            <Navar1 />
            
            <Hero />
            <CardHome />
            <CardHomePart2 />
            <CardHomePart3 />
            <ShopIcons />
            <Slider/>

        </>
    )
}
