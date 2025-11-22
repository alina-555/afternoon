
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import './App.css'
import NavMenu from './components/molecules/NavMenu/NavMenu'
// import Button from './components/atoms/Button/Button'
import NavTop from './components/molecules/NavTop/NavTop'
import SliderHome from './components/molecules/SliderHome/SliderHome'
import NavBar from './components/organisms/NavBar/NavBar'
import NavMobile from './components/organisms/NavMobile/NavMobile'
import HomeWrapper from './HomeWrapper/HomeWrapper'
import ShopAllPage from './pages/ShopAllPage/ShopAllPage'
import OneProductPage from './pages/OneProductPage/OneProductPage'
import FurniturePage from './pages/FurniturePage/FurniturePage'
import LightingPage from './pages/LightingPage/LightingPage'
import RugsPage from './pages/RugsPage/RugsPage'
import AboutPage from './pages/AboutPage/AboutPage'
import StoriesPage from './pages/StoriesPage/StoriesPage'
import ContactPage from './pages/ContactPage/ContactPage'
import HomePage from './pages/HomePage/HomePage'
import { useDebugValue, useEffect } from 'react'
import Aos from 'aos'
import 'aos/dist/aos.css';
import BestsellersPage from './pages/BestsellersPage/BestsellersPage'
import NewPage from './pages/NewPage/NewPage'
import SalePage from './pages/SalePage/SalePage'
import OneStoryPage from './pages/OneStoryPage/OneStoryPage'
import ErrorPage from './pages/ErrorPage/ErrorPage'
import AdminLoginPage from './pages/AdminLoginPage/AdminLoginPage'
import AdminWrapper from './AdminWrapper/AdminWrapper'
import AdminDashboardPage from './pages/AdminDashboardPage/AdminDashboardPage'
import AdminProductsPage from './pages/AdminProductsPage/AdminProductsPage'
import AdminStoriesPage from './pages/AdminStoriesPage/AdminStoriesPage'
import { useDispatch, useSelector } from 'react-redux'
import { isAuthSelector, setIsAuth } from './store/slices/loginSlice/loginSlice'



function App() {
  const navigate = useNavigate()
  const lang = localStorage.getItem('lang') || 'en'
  const { pathname } = useLocation()
  const  isAuth  = useSelector(isAuthSelector)
  const localIsAuth = localStorage.getItem("isAuth") || "false"
  const dispatch = useDispatch()
  console.log(pathname);
  console.log(isAuth,"isAuth");
  console.log(localIsAuth,"local");
  
  

  useEffect(() => {
    Aos.init({
      duration: 1000,
      easing: 'ease',
      once: true,
      anchorPlacement: 'top-bottom',
    });
  }, [])
  useEffect(() => {
    if (pathname === '/') {
      navigate(`/${lang}`)
    }
  }, [lang])
  useEffect(()=>{
    dispatch(setIsAuth(localIsAuth === "true" ? true : false))
  },[])

  return (
    <div className='app'>
      <Routes>
        <Route path='/' element={<HomeWrapper />}>
          <Route path=':lang/'>
            <Route index element={<HomePage />} />
            <Route path='shopAll' element={<ShopAllPage />} />
            <Route path='furniture' element={<FurniturePage />} />
            <Route path='lighting' element={<LightingPage />} />
            <Route path='rugs' element={<RugsPage />} />
            <Route path='bestsellers' element={<BestsellersPage />} />
            <Route path='new' element={<NewPage />} />
            <Route path='sale' element={<SalePage />} />
            <Route path='product/:id' element={<OneProductPage />} />
            <Route path='about' element={<AboutPage />} />
            <Route path='stories'  >
              <Route index element={<StoriesPage />} />
              <Route path=':id' element={<OneStoryPage />} />
            </Route>
            <Route path='contact' element={<ContactPage />} />
          </Route>
        </Route>
        {!isAuth && localIsAuth === "false" &&
          <Route path='/admin/login' element={<AdminLoginPage />} />
        }
        {isAuth && localIsAuth === "true" &&
          <Route path='/admin' element={<AdminWrapper />}>
            <Route path='/admin/dashboard' element={<AdminDashboardPage />} />
            <Route path='/admin/products' element={<AdminProductsPage />} />
            <Route path='/admin/stories' element={<AdminStoriesPage />} />
          </Route>
        }
        <Route path='*' element={<ErrorPage />} />
      </Routes>
    </div>
  )
}

export default App
