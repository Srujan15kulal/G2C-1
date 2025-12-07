'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Settings, User, LogOut } from 'lucide-react'
import { useSession, signOut } from 'next-auth/react'

interface NavbarProps {
  showSettings?: boolean
  showProfile?: boolean
}

export default function Navbar({ showSettings = true, showProfile = true }: NavbarProps) {
  const pathname = usePathname()
  const { data: session } = useSession()

  const getPageTitle = () => {
    switch (pathname) {
      case '/home':
        return 'Dashboard'
      case '/interests':
        return 'Select Interests'
      case '/stream':
        return 'Choose Stream'
      case '/career':
        return 'Career Path'
      case '/companies':
        return 'Target Companies'
      case '/skills':
        return 'Skill Gap Analysis'
      case '/roadmap':
        return 'Career Roadmap'
      case '/mocktest':
        return 'Mock Test'
      case '/settings':
        return 'Settings'
      case '/profile':
        return 'Profile'
      default:
        return 'G2C'
    }
  }

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/home" className="flex flex-col">
            <span className="text-xl font-bold text-primary-600">G2C</span>
            <span className="text-[10px] text-gray-500 -mt-1">Gateway to Career</span>
          </Link>
          <div className="h-6 w-px bg-gray-200"></div>
          <h1 className="text-gray-900 font-medium">{getPageTitle()}</h1>
        </div>

        <div className="flex items-center space-x-3">
          {session?.user && (
            <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600 mr-2">
              <span>{session.user.name}</span>
            </div>
          )}

          {showSettings && (
            <Link href="/settings" className="p-2 text-gray-500 hover:text-primary-600 transition-colors">
              <Settings className="w-5 h-5" />
            </Link>
          )}

          {showProfile && (
            <Link href="/profile" className="p-2 text-gray-500 hover:text-primary-600 transition-colors">
              <User className="w-5 h-5" />
            </Link>
          )}

          {session && (
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="p-2 text-gray-500 hover:text-red-600 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}
