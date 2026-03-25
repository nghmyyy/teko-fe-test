import { ToastContainer } from 'react-toastify'
import './App.css'
import { ProductManagement } from './feature/product-management/page/ProductManagement'

function App() {

  return (
    <>
      <ProductManagement />
      <ToastContainer />
    </>
  )
}

export default App
