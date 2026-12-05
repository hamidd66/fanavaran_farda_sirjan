import { Outlet } from 'react-router-dom'
import MainSidebar from 'components/layout/public/MainSidebar'
import MainHeader from 'components/layout/public/MainHeader'
import MainFooter from 'components/layout/public/MainFooter'

function MainLayout() {
  return (
    <>
      <header className='position-sticky top-0 z-3 bg-body'>
        <MainHeader />
      </header>

      <aside>
        <MainSidebar />
      </aside>

      <main style={{ minHeight: "100dvh" }}>
        <Outlet />
      </main>

      <footer>
        <MainFooter />
      </footer>
    </>
  )
}

export default MainLayout