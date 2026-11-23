import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                nrp: { label: "NRP", type: "text" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.nrp || !credentials?.password) {
                    return null;
                }

                const user = await prisma.user.findUnique({
                    where: { nrp: credentials.nrp as string },
                });

                if (!user) {
                    return null;
                }

                const isPasswordValid = await bcrypt.compare(
                    credentials.password as string,
                    user.password
                );

                if (!isPasswordValid) {
                    return null;
                }

                return {
                    id: String(user.id),
                    name: user.nama,
                    email: user.email,
                    role: user.role,
                    nrp: user.nrp
                };
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = (user as any).role;
                token.nrp = (user as any).nrp;
            }
            return token;
        },
        async session({ session, token }) {
            if(session.user) {
                (session.user as any).role = token.role;
                (session.user as any).nrp = token.nrp;
            }
            return session;
        },
    },
    pages: {
        signIn: "/login",
    },
});