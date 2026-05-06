import Header from "./components/Header";
import Footer from "./components/Footer";
import {  Routes, Route } from "react-router";
import Home from "./pages/Home";
import ArtisanDetail from "./pages/ArtisanDetail";
import ArtisanList from "./pages/ArtisanList";
import NotFound from "./pages/Notfound";
import LegalPage from "./pages/Legalepage";

function App() {
 
  return (
    <>
      <div className="site-layout d-flex flex-column min-vh-100">
        <Header />
        <main id="main-content" className="flex-grow-1" tabIndex={-1}>
          <Routes>
            <Route path='/' element={<Home></Home>} />
            <Route path='/categorie/:categorieNom' element={<ArtisanList></ArtisanList>} />
            <Route path='/artisan/:id' element={<ArtisanDetail></ArtisanDetail>} />
            <Route path='/legales/:details' element={<LegalPage></LegalPage>} />
            <Route path='*' element={<NotFound></NotFound>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
