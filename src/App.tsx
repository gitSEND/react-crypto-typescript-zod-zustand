import { useEffect } from 'react'
import CriptoSearchForm from './components/CriptoSearchForm'
import { useCryptoStore } from './store'
import CryptopPriceDisplay from './components/CryptopPriceDisplay'

function App() {
  const fetchCrypto = useCryptoStore((state) => state.fetchCryptos)

  useEffect(() => {
    fetchCrypto()
  })

  return (
    <div className='container'>
      <h1 className='app-title'>
        Cotizador <span>criptomonedas</span>
      </h1>

      <div className='content'>
        <CriptoSearchForm />
        <CryptopPriceDisplay />
      </div>
    </div>
  )
}

export default App
