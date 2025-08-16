
import Link from "next/link"
const NavLink = () => {
  return (
    <div className="flex justify-between align-items-center bg-teal-600 p-6 w-full my-6">
                 <h2>Logo</h2>
                 <ul className="flex gap-4">
                       <li className="active:text-shadow-background"><Link href="/">Home</Link></li>
                        <li className="active:text-shadow-background"> <Link href="/about">About</Link></li>
                        <li className="active:text-shadow-background"> <Link href="/products">Products </Link></li>
                        <li className="active:text-shadow-background"> <Link href="/contact">Contact</Link></li>
                  </ul>
    </div>
  )
}

export default NavLink
