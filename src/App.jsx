import './App.css'
import Header from './components/Header.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Testimonials from './components/Testimonials.jsx'
import Blog from './components/Blog.jsx'
import Contact from './components/Contact.jsx'
import SignIn from './components/SignIn.jsx'
import Footer from './components/Footer.jsx'
import Courses from './components/Courses.jsx'

function App() {
  return (
    <>
      <Header />
      <main className="page-shell">
        <Home />
        <Courses />
        
      </main>
      <Footer />
    </>
  )
}

export default App
