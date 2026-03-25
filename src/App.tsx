import { ToastContainer } from 'react-toastify'
import './App.css'
import { ProductManagement } from './feature/product-management/page/ProductManagement'
import { Box } from '@mui/material'

function App() {

  return (
    <Box sx={{
      display: "flex",
      justifyContent: "center",
      alignContent: "center"
    }}>
      <ProductManagement />
      <ToastContainer />
    </Box>
  )
}

export default App
