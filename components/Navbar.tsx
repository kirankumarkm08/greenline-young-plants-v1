"use client"

import { useState } from "react"
import { Leaf, Menu, Moon, Sun, Globe } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import { NaviItems } from "@/constants/NaviItems"

export default function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState("EN")

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    // In a real app, you'd implement actual dark mode logic here
    document.documentElement.classList.toggle("dark")
  }

  const languages = [
    { code: "EN", name: "English" },
    { code: "ES", name: "Español" },
    { code: "FR", name: "Français" },
    { code: "DE", name: "Deutsch" },
    { code: "NL", name: "Nederlands" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-gray-950/95 dark:supports-[backdrop-filter]:bg-gray-950/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
  <Image src="/logos/greenlineyoungplants-logo.png" alt="Logo" width={200} height={100} className="mix-blend-normal" />
</Link>


        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 font-bold">
         {NaviItems.map((item) => (
          <div key={item.name}>
            {item.dropdownMenu ? (
              <DropdownMenu>
                <DropdownMenuTrigger className="text-gray-700 capitalize hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400 transition-colors">
                  {item.name}
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {item.dropdownMenu.map((subItem) => (
                    <DropdownMenuItem key={subItem.href} asChild>
                      <Link href={subItem.href} className="capitalize">
                        {subItem.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href={item.href || ""} className="text-gray-700 capitalize hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400 transition-colors">
                {item.name}
              </Link>
            )}
          </div>
         ))}
        </nav>

        {/* Desktop Controls */}
       

        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="sm" className="md:hidden h-9 w-9 px-0">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80">
            <div className="flex flex-col h-full">
              {/* Mobile Header */}
              <div className="flex items-center justify-between pb-4 border-b">
                <div className="flex items-center space-x-2 justify-center">
                <Image src="/logos/greenlineyoungplants-logo.png" alt="Logo" width={100} height={100} className=" mt-3 px-2 flex justify-center items-center" />
                </div>
              </div>

              {/* Mobile Navigation */}
              <nav className="flex flex-col space-y-2 ">
                {NaviItems.map((item) => (
                  <div key={item.name}>
                    {item.dropdownMenu ? (
                      <div className="space-y-1 ">
                        <p className="text-lg font-medium text-gray-700 dark:text-gray-300 capitalize px-2 py-1">
                          {item.name}
                        </p>
                        <div className="pl-4 space-y-1">
                          {item.dropdownMenu.map((subItem) => (
                            <SheetClose asChild key={subItem.href}>
                              <Link
                                href={subItem.href}
                                className="block border-b text-base text-gray-600 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400 transition-colors capitalize px-2 py-1"
                              >
                                {subItem.label}
                              </Link>
                            </SheetClose>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <SheetClose asChild>
                        <Link
                          href={item.href || ""}
                          className="block text-lg font-medium text-gray-700 hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400 transition-colors capitalize px-2 py-1"
                        >
                          {item.name}
                        </Link>
                      </SheetClose>
                    )}
                  </div>
                ))}
              </nav>

              {/* Mobile Controls */}
            
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
