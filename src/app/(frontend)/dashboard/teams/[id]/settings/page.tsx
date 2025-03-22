"use client"

import Loading from "@/components/loading"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { SessionContext } from "@/context/SessionContext"
import { useToast } from "@/hooks/use-toast"
import { deleteTeam, getOneTeam, updateTeam } from "@/lib/api/teams"
import { zodResolver } from "@hookform/resolvers/zod"
import { useQuery } from "@tanstack/react-query"
import { useParams, useRouter } from "next/navigation"
import { useContext, useTransition } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

const formSchema = z.object({
    name: z.string()
        .min(3, "Name must be at least 3 characters long")
})

export default function Page() {
    const params = useParams() as { id: string }
    const session = useContext(SessionContext)
    const { toast } = useToast()
    const router = useRouter()

    const team = useQuery({
        queryKey: ["team", params.id],
        queryFn: () => getOneTeam(session?.access_token!, params.id),
        enabled: !!session
    })

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema)
    })

    const [isPending, startTransition] = useTransition()

    function onSubmit(values: z.infer<typeof formSchema>) {
        startTransition(async () => {
            await updateTeam(session?.access_token!, params.id, {
                team_name: values.name
            })
            toast({
                title: "Team updated",
                description: "Team has been updated successfully",
            })
        })
    }

    function deleteTeamAction() {
        startTransition(async () => {
            deleteTeam(session?.access_token!, params.id)
            toast({
                title: "Team deleted",
                description: "Team has been deleted successfully",
            })
        })

        router.push("/dashboard/teams")
    }

    if (team.isPending) {
        return <Loading />
    }

    return (
        <main>
            <Card className="max-w-xl">
                <CardTitle className="p-6">
                    Settings
                </CardTitle>
                <CardContent className="space-y-4">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField
                                name="name"
                                defaultValue={team.data?.data.team_name!}
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Team name</FormLabel>
                                        <FormControl>
                                            <Input {...field} type="text" placeholder="Team name" />
                                        </FormControl>
                                        <FormMessage {...field} />
                                    </FormItem>
                                )}
                            />

                            <Button type="submit" variant="default" className="w-full" disabled={isPending}>
                                Save
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            <Card className="max-w-xl mt-10">
                <CardTitle className="p-6">
                    Danger zone
                </CardTitle>
                <CardContent className="space-y-4">
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="default" className="w-full">
                                Delete team
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>
                                    Are you sure?
                                </DialogTitle>
                                <DialogDescription>
                                    This action cannot be undone. This will permanently delete the team and all its projects.
                                </DialogDescription>
                            </DialogHeader>
                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button variant="default" className="w-full">
                                        Cancel
                                    </Button>
                                </DialogClose>
                                <Button variant="destructive" className="w-full" onClick={deleteTeamAction} disabled={isPending}>
                                    Yes, delete team
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </CardContent>
            </Card>
        </main>
    )
}