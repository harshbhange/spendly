import { UserButton } from "@/components/shared/user.button"
import { useSideBar } from "@/context/sidebar.context"
import { Button } from "@/components/ui/button"

import { RiMenuFill } from "react-icons/ri";
import { RxCross2 } from "react-icons/rx";



export function DashboardTopBar() {
  const { isOpen, setIsOpen } = useSideBar()
  return (
    <header className="flex h-16 z-99 flex-row-reverse md:flex-row items-center justify-between border-b bg-card px-6">

      <div className="md:hidden block">
        <Button variant={"ghost"} onClick={() => setIsOpen(pre => !pre)} >
          {isOpen ? <RxCross2 className="size-4" />
            : <RiMenuFill className="size-4" />}
        </Button>
      </div>
      <div className="hidden md:block">
        <p className="text-sm font-medium">My Workspace</p>
      </div>
      <UserButton />
    </header>
  )
}
