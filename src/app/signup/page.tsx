'use client';
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Logo from "@/components/logo"
import { useAuth, useFirestore, useUser } from "@/firebase"
import { initiateEmailSignUp } from "@/firebase/non-blocking-login"
import { setDoc, doc } from "firebase/firestore"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import type { UserRole } from "@/types"
import { useToast } from "@/hooks/use-toast"
import { createUserWithEmailAndPassword } from "firebase/auth"

const signupSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
  industry: z.string().min(2, { message: "Please enter your industry." }),
});

export default function SignupPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const [role, setRole] = useState<UserRole>('Entrepreneur');

  const form = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      industry: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof signupSchema>) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
      const newUser = userCredential.user;

      if (newUser) {
        const userRef = doc(firestore, 'users', newUser.uid);
        await setDoc(userRef, {
            name: values.name,
            email: values.email,
            role: role,
            industry: values.industry,
            skills: [],
            isVerified: false,
            avatarUrl: `https://picsum.photos/seed/${newUser.uid}/200/200`,
            profile: {},
        });
        // The useEffect will handle the redirect
      }
    } catch (error: any) {
        let description = "An unexpected error occurred during signup. Please try again.";
        if (error.code === 'auth/email-already-in-use') {
            description = "This email address is already in use by another account.";
        }
        toast({
            variant: "destructive",
            title: "Signup Failed",
            description,
        });
    }
  };

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  const onTabChange = (value: string) => {
    setRole(value as UserRole);
    form.reset();
  }

  const getRoleDescription = (role: UserRole) => {
    switch (role) {
        case 'Entrepreneur': return "Start your journey by telling us about your vision.";
        case 'Investor': return "Find the next big thing to invest in.";
        case 'Freelancer': return "Lend your skills to exciting new ventures.";
        default: return "";
    }
  }

  if(isUserLoading || user) {
    return <div className="h-screen w-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
            <Link href="/" className="inline-block" prefetch={false}>
                <Logo className="text-3xl"/>
            </Link>
        </div>
        <Tabs defaultValue="entrepreneur" className="w-full" onValueChange={onTabChange}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="Entrepreneur">Entrepreneur</TabsTrigger>
            <TabsTrigger value="Investor">Investor</TabsTrigger>
            <TabsTrigger value="Freelancer">Freelancer</TabsTrigger>
          </TabsList>
            <Card className="mt-4">
                <CardHeader>
                    <CardTitle className="font-headline">{role} Signup</CardTitle>
                    <CardDescription>
                        {getRoleDescription(role)}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem className="space-y-2">
                                    <FormLabel>Full Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Ada Lovelace" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem className="space-y-2">
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input type="email" placeholder="ada@example.com" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem className="space-y-2">
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                        <Input type="password" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="industry"
                            render={({ field }) => (
                                <FormItem className="space-y-2">
                                    <FormLabel>Primary Domain/Industry</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g. FinTech, HealthTech" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                            Create Account
                        </Button>
                    </form>
                    </Form>
                </CardContent>
            </Card>
        </Tabs>
        <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/" className="underline" prefetch={false}>
                Log in
            </Link>
        </div>
      </div>
    </div>
  )
}
