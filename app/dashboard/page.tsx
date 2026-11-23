import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
    const session = await auth();

    if (!session?.user) {
        redirect("/login");
    }

    const user = session.user as {
        name?: string;
        email?: string;
        nrp?: string;
        role?: string
    };

    return (
        <>
            <p>
                Halo, {user.name}
            </p>
        </>
    )
}