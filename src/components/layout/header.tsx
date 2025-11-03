import { Bell, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SidebarTrigger } from "@/components/ui/sidebar"
import UserNav from "@/components/user-nav"
import { getNotificationsForUser, getCurrentUser } from "@/lib/data"
import { AppNotification } from "@/types"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"

function NotificationItem({ notification }: { notification: AppNotification }) {
    return (
        <div className="flex items-start gap-4">
            <Avatar className="h-8 w-8">
                <AvatarImage src={`https://picsum.photos/seed/${notification.userId}/40/40`} />
                <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
                <p className="font-medium">{notification.title}</p>
                <p className="text-sm text-muted-foreground">{notification.description}</p>
                <p className="text-xs text-muted-foreground">{formatDistanceToNow(notification.timestamp, { addSuffix: true })}</p>
            </div>
        </div>
    )
}

export default function Header() {
  const currentUser = getCurrentUser();
  const notifications = getNotificationsForUser(currentUser.id);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <header className="flex h-16 items-center gap-4 border-b bg-card/50 px-4 md:px-6 sticky top-0 z-30">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <div className="w-full flex-1">
        <form>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search startups, users..."
              className="w-full appearance-none bg-background pl-8 shadow-none md:w-2/3 lg:w-1/3"
            />
          </div>
        </form>
      </div>
       <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
                <span className="absolute top-1 right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary/90"></span>
                </span>
            )}
            <span className="sr-only">Toggle notifications</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80" align="end">
            <div className="p-4">
                <h3 className="font-medium mb-4">Notifications</h3>
                <div className="space-y-4">
                    {notifications.slice(0, 3).map(n => <NotificationItem key={n.id} notification={n} />)}
                </div>
                 <Button variant="ghost" className="w-full mt-4" asChild>
                    <Link href="/notifications">View all notifications</Link>
                </Button>
            </div>
        </PopoverContent>
      </Popover>
      <UserNav user={currentUser} />
    </header>
  )
}
