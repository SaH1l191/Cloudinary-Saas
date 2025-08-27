import { UserButton } from "@clerk/nextjs"
import Link from "next/link"

const Header = () => {
  return (
    <header className=" sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <nav className="flex h-16 items-center justify-center gap-8 md:gap-12">
          <Link
            href="/home"
            className="relative text-sm font-medium text-foreground/80 transition-colors hover:text-foreground hover:scale-105 active:scale-95 group"
          >
            <span className="capitalize tracking-wide">Home</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link
            href="/video-upload"
            className="relative text-sm font-medium text-foreground/80 transition-colors hover:text-foreground hover:scale-105 active:scale-95 group"
          >
            <span className="capitalize tracking-wide">Video Upload</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link
            href="/social-share"
            className="relative text-sm font-medium text-foreground/80 transition-colors hover:text-foreground hover:scale-105 active:scale-95 group"
          >
            <span className="capitalize tracking-wide">Social Share</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>


          <div className="flex items-center">
            <UserButton afterSignOutUrl="/home" />
          </div>

        </nav>
      </div>
    </header>
  )
}

export default Header
