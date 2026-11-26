import { useState } from 'react'
import { Container, Logo, LogoutBtn } from '../index'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Menu, X } from 'lucide-react'

const Header = () => {
  const authStatus = useSelector((state) => state.auth.status)
  const navigate = useNavigate()

  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    {
      name: 'Home',
      slug: '/',
      active: true
    },
    {
      name: 'Login',
      slug: '/login',
      active: !authStatus,
    },
    {
      name: 'Signup',
      slug: '/signup',
      active: !authStatus,
    },
    {
      name: 'All Posts',
      slug: '/all-posts',
      active: authStatus,
    },
    {
      name: 'Add Post',
      slug: '/add-post',
      active: authStatus,
    },
  ]

  const handleNavigation = (slug) => {
    navigate(slug)
    setMenuOpen(false)
  }

  return (
    <header className='py-3 shadow bg-blue-100'>
      <Container>
        <nav className='flex items-center justify-between'>

          {/* Logo */}
          <div>
            <Link to='/' onClick={() => setMenuOpen(false)}>
              <Logo width='70px' />
            </Link>
          </div>

          {/* Desktop Navbar */}
          <ul className='hidden md:flex ml-auto items-center'>
            {navItems.map((item) =>
              item.active ? (
                <li key={item.name}>
                  <button
                    onClick={() => navigate(item.slug)}
                    className='inline-block px-4 py-2 cursor-pointer rounded-full hover:bg-blue-200 active:bg-blue-300 transition-all duration-200'
                  >
                    {item.name}
                  </button>
                </li>
              ) : null
            )}

            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>

          {/* Hamburger Button */}
          <button
            className='md:hidden p-2'
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label='Toggle navigation menu'
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* Mobile Navbar */}
        {menuOpen && (
          <ul className='md:hidden flex flex-col gap-2 mt-4 py-3 border-t border-gray-400'>
            {navItems.map((item) =>
              item.active ? (
                <li key={item.name}>
                  <button
                    onClick={() => handleNavigation(item.slug)}
                    className='w-full text-left px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-200 active:bg-blue-300 transition-all duration-200'
                  >
                    {item.name}
                  </button>
                </li>
              ) : null
            )}

            {authStatus && (
              <li className='px-4 py-2'>
                <LogoutBtn />
              </li>
            )}
          </ul>
        )}
      </Container>
    </header>
  )
}

export default Header