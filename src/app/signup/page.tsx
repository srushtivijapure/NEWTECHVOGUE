'use client';
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Logo from "@/components/logo"
import { useAuth, useFirestore, useUser } from "@/firebase"
import { initiateEmailSignUp } from "@/firebase/non-blocking-login"
import { createInitialUser } from "@/lib/data"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import type { UserRole } from "@/types"

const signupSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
  industry: z.string().min(2, { message: "Please enter your industry." }),
});

export default function SignupPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { user } = useUser();
  const router = useRouter();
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
    initiateEmailSignUp(auth, values.email, values.password);
    // In a real app, you would wait for the user to be created before creating the user document
    // This is a simplified example
    setTimeout(() => {
        createInitialUser(firestore, { ...values, role });
    }, 1000)
  };

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);
  
  const SignupForm = ({ roleName }: { roleName: UserRole }) => {
    useEffect(() => {
        setRole(roleName);
        form.reset();
    }, [roleName])

    return (
         <Card>
            <CardHeader>
            <CardTitle className="font-headline">{roleName} Signup</CardTitle>
            <CardDescription>
                {
                    roleName === 'Entrepreneur' ? "Start your journey by telling us about your vision." :
                    roleName === 'Investor' ? "Find the next big thing to invest in." :
                    "Lend your skills to exciting new ventures."
                }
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
    )
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
            <Link href="/" className="inline-block" prefetch={false}>
                <Logo className="text-3xl"/>
            </Link>
        </div>
        <Tabs defaultValue="entrepreneur" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="entrepreneur">Entrepreneur</TabsTrigger>
            <TabsTrigger value="investor">Investor</TabsTrigger>
            <TabsTrigger value="freelancer">Freelancer</TabsTrigger>
          </TabsList>
          <TabsContent value="entrepreneur">
            <SignupForm roleName="Entrepreneur" />
          </TabsContent>
          <TabsContent value="investor">
            <SignupForm roleName="Investor" />
          </TabsContent>
          <TabsContent value="freelancer">
            <SignupForm roleName="Freelancer" />
          </TabsContent>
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
