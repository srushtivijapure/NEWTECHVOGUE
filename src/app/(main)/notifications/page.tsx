'use client';
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";
import { Bell } from "lucide-react";
import { useCollection, useFirestore, useUser } from "@/firebase";
import type { AppNotification } from "@/types";
import { collection, query, where } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/provider";

export default function NotificationsPage() {
    const { user: currentUser } = useUser();
    const firestore = useFirestore();

    const notificationsQuery = useMemoFirebase(() => {
        if (!currentUser) return null;
        return query(collection(firestore, 'notifications'), where('userId', '==', currentUser.uid));
    }, [firestore, currentUser]);

    const { data: notifications } = useCollection<AppNotification>(notificationsQuery);


    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-2"><Bell/> Notifications</h1>
                <p className="text-muted-foreground">All your recent updates in one place.</p>
            </div>
            <Card>
                <CardContent className="p-0">
                    <div className="divide-y">
                        {notifications?.map(notification => (
                            <div key={notification.id} className={cn("p-6 flex items-start gap-4", !notification.isRead && "bg-secondary/50")}>
                                {!notification.isRead && (
                                    <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0"></div>
                                )}
                                <Avatar className="h-10 w-10">
                                    <AvatarImage src={`https://picsum.photos/seed/${notification.id}/40/40`} />
                                    <AvatarFallback>N</AvatarFallback>
                                </Avatar>
                                <div className="grid gap-1 flex-1">
                                    <p className="font-medium">{notification.title}</p>
                                    <p className="text-sm text-muted-foreground">{notification.description}</p>
                                    <p className="text-xs text-muted-foreground">{formatDistanceToNow(notification.timestamp.toDate(), { addSuffix: true })}</p>
                                </div>
                            </div>
                        ))}
                         {notifications?.length === 0 && (
                            <div className="p-6 text-center text-muted-foreground">
                                You have no notifications.
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
