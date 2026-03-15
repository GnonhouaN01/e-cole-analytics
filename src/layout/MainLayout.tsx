import React from 'react'
import Sidebar from '../components/Sidebar/Sidebar';
import Header from './Header';

interface MainProps{
   readonly children: React.ReactNode
}
export default function MainLayout({children}:MainProps) {
  return (
    <div className='flex min-h-screen bg-bg-light'>
      {/* mon sidebar */}
      <Sidebar/>
      <div className="flex-1 flex flex-col">
            {/* mon header */}
            <Header/>
            <main className="p-8">
                {children}
            </main>
      </div>
    </div>
  )
}
