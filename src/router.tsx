import { Link, Route, Routes } from 'react-router'
import Layout from './components/layout/Layout'
import CoinsPage from './pages/CoinsPage'
import FavoritesPage from './pages/FavoritesPage'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<CoinsPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="*" element={
          <>
            <h1>Страница не найдена</h1>
            <Link to="/">Перейти ко всем монетам</Link>
          </>
        } />
      </Route>
    </Routes>
  )
}

export default AppRoutes;
