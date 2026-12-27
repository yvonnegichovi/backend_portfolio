import { MotionConfig } from 'framer-motion';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Ribbon from '@/components/Ribbon';
import Work from '@/components/Work';
import Stack from '@/components/Stack';
import Pitch from '@/components/Pitch';
import Process from '@/components/Process';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => (
    <MotionConfig reducedMotion='user'>
        <Header />
        <main id='main' className='bg-background'>
            <Hero />
            <Ribbon />
            <Pitch />
            <Work />
            <Stack />
            <Process />
            <Experience />
            <Contact />
        </main>
        <Footer />
    </MotionConfig>
);

export default Index;
