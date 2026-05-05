import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// Options d'authentification (mock pour l'instant)
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Mot de passe", type: "password" },
      },
      async authorize(credentials) {
        // TODO: Remplacer par vérification réelle en BDD MySQL
        // Pour l'instant, mock : un seul super admin autorisé
        if (
          credentials?.email === "admin@it-memfa.org" &&
          credentials?.password === "SuperAdmin2026!"
        ) {
          return {
            id: "1",
            name: "Super Admin",
            email: "admin@it-memfa.org",
            role: "superadmin",
          };
        }
        return null;
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 24 * 60 * 60, // 24 heures
  },
  pages: {
    signIn: "/login", // Page de connexion personnalisée (à créer)
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };