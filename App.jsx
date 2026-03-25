import React from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/home/Hero'
import FeaturedPost from './components/home/FeaturedPost'
import PostGrid from './components/home/PostGrid'
import Newsletter from './components/home/Newsletter'

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-yellow/30">
      <Header />
      
      <main className="flex-grow flex flex-col">
        <Hero />
        <FeaturedPost />
        <PostGrid />
        <Newsletter />
      </main>

      <Footer />
    </div>
  )
}

export default App
