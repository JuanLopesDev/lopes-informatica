import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import QuotePage from './pages/QuotePage'
import { QuoteProvider, useQuote } from './context/QuoteContext'

function Shell() {
  const { page } = useQuote()
  return (
    <>
      <Navbar />
      <main>{page === 'quote' ? <QuotePage /> : <HomePage />}</main>
      <Footer />
    </>
  )
}

export default function App() {
  // HMR smoke test.
  return (
    <QuoteProvider>
      <Shell />
    </QuoteProvider>
  )
}
