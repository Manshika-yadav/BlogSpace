import { Link } from 'react-router-dom'
import Logo from '../Logo'

const Footer = () => {
  return (
    <footer className="bg-slate-50 py-10 sm:py-12 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">

          <div className="flex flex-col justify-between gap-5">
            <Link to="/" className="inline-flex items-center">
              <Logo width="100px" />
            </Link>

            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} Blogify. All rights reserved.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Company
            </h3>

            <ul className="space-y-3">
              {['Features', 'Pricing', 'Affiliate Program', 'Press Kit'].map((item) => (
                <li key={item}>
                  <Link
                    to="/"
                    className="text-sm font-medium text-slate-700 hover:text-blue-800 transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Support
            </h3>

            <ul className="space-y-3">
              {['Account', 'Help', 'Contact Us', 'Customer Support'].map((item) => (
                <li key={item}>
                  <Link
                    to="/"
                    className="text-sm font-medium text-slate-700 hover:text-blue-800 transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Legals
            </h3>

            <ul className="space-y-3">
              {['Terms & Conditions', 'Privacy Policy', 'Licensing'].map((item) => (
                <li key={item}>
                  <Link
                    to="/"
                    className="text-sm font-medium text-slate-700 hover:text-blue-800 transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer