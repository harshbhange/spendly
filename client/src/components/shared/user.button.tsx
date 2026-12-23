import { useState } from "react"
import { useNavigate } from "react-router"
import { FiLogOut } from "react-icons/fi"
import { toast } from "react-toastify"

import { useAuth } from "@/context/auth.context"
import { logoutAPI } from "@/api/auth.api"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import ThemeButton from "./theme.button"

export function UserButton() {
  const { user, checkAuth } = useAuth()
  const navigate = useNavigate()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true)

      await logoutAPI()
      await checkAuth()

      toast.success("Logged out successfully!")
      navigate("/login", { replace: true })
    } catch {
      toast.error("Unable to log out. Please try again.")
    } finally {
      setIsLoggingOut(false)
    }
  }

  const initials = user?.name?.slice(0, 2).toUpperCase() || "U"

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button className="flex items-center gap-2 bg-background text-foreground hover:bg-background" />
        }
      >
        <Avatar className="size-9">
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>

        <span className="hidden sm:block">{user?.name || "User"}</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <div className="flex flex-col gap-1">
              <span>{user?.name}</span>
              <span className="text-xs font-normal text-muted-foreground">
                {user?.email}
              </span>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>

          <ThemeButton />
        </DropdownMenuGroup>
        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="text-destructive focus:text-destructive"
          >
            <FiLogOut className="mr-2" />
            {isLoggingOut ? "Logging out..." : "Log out"}
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
