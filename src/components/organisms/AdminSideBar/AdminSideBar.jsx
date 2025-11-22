import { useState } from "react"
import { Menu, Home, Settings, User, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import SideBarMenu from "../../molecules/SideBarMenu/SideBArMenu"
import { useDispatch } from "react-redux"
import { setIsAuth } from "../../../store/slices/loginSlice/loginSlice"
import { useNavigate } from "react-router-dom"

function AdminSideBar() {
  const [open, setOpen] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const menuItems = [
    { name: "Dashboard", icon: Home, href: "/admin/dashboard" },
    { name: "Products", icon: User, href: "/admin/products" },
    { name: "Stories", icon: Settings, href: "/admin/stories" },

  ]

  const handleLogOut = () =>{
    dispatch(setIsAuth(false))
    localStorage.removeItem("isAuth")
    navigate("/admin/login")
  }

  return (
    <div className="flex">
      {/* Mobile Menu Button */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>

        {/* Mobile Sidebar */}
        <SheetContent side="left" className="!p-0 w-64">
          <ScrollArea className="h-full !p-4">
            <SideBarMenu onClick={() => setOpen(false)} items={menuItems} />
          </ScrollArea>
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex justify-between md:flex-col w-64 border-r bg-muted/40 h-[calc(100vh-60px)] !p-4">
        <SideBarMenu items={menuItems} />
        <Button onClick={handleLogOut}>Log Out</Button>
      </aside>
    </div>
  )
}
export default AdminSideBar