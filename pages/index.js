import Head from 'next/head';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import Education from '../components/Education';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>Yohan Rodrigo - Audit Project Manager | KPMG Maldives</title>
        <meta name="description" content="Professional portfolio of Yohan Rodrigo, experienced Audit Project Manager at KPMG Maldives. Expertise in financial auditing, risk assessment, and project management." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Yohan Rodrigo - Audit Project Manager" />
        <meta property="og:description" content="Professional portfolio showcasing expertise in audit management and financial analysis." />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-white dark:bg-gray-600 transition-colors">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}