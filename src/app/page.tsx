"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [activePage, setActivePage] = useState<"home" | "about" | "contact">("home")

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-purple-700 text-gray-100 font-sans flex flex-col">
      {/* Navbar */}
      <header className="bg-purple-800 shadow-md fixed top-0 w-full z-10">
        <nav className="flex justify-center gap-8 p-4 font-semibold text-lg">
          <button 
            onClick={() => setActivePage("home")} 
            className={`${activePage === "home" ? "text-white border-b-2 border-white" : "text-gray-300"} hover:text-white`}
          >
            🏠 Home
          </button>
          <button 
            onClick={() => setActivePage("about")} 
            className={`${activePage === "about" ? "text-white border-b-2 border-white" : "text-gray-300"} hover:text-white`}
          >
            ℹ️ About
          </button>
          <button 
            onClick={() => setActivePage("contact")} 
            className={`${activePage === "contact" ? "text-white border-b-2 border-white" : "text-gray-300"} hover:text-white`}
          >
            📞 Contact
          </button>
        </nav>
      </header>

      {/* Pages */}
      <main className="flex-1 pt-28 px-6">
        {/* Home */}
        {activePage === "home" && (
          <section className="max-w-5xl mx-auto text-center space-y-6">
            <h1 className="text-5xl font-extrabold text-white">Abdul Rehman's Website</h1>
            <p className="text-lg text-gray-200">Dark elegant theme using purple gradient.</p>
            <img 
              src="https://images.unsplash.com/photo-1503264116251-35a269479413?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="Modern workspace" 
              className="mx-auto rounded-2xl shadow-2xl w-128 max-w-3xl"
            />
          </section>
        )}

        {/* About */}
        {activePage === "about" && (
          <section className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-4xl font-bold text-white">About Abdul Rehman</h2>
            <p className="text-gray-200">Specialist in building professional dark-themed websites.</p>
          </section>
        )}

        {/* Contact */}
        {activePage === "contact" && (
          <section className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-4xl font-bold text-white">Contact</h2>
            <p className="text-gray-200">📧 abdulrehmanbhatti976@gmail.com</p>
            <p className="text-gray-200">📞 345 8229007</p>
          </section>
        )}
      </main>
    </div>
  )
}

export default Page
