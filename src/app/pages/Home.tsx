'use client';

import { Layout } from "@/components/Layout";
import { RequestInfo } from "rwsdk/worker";

export function Home({ ctx }: RequestInfo) {
  return (
    <Layout user={ctx.user}>
      <div>
        <p>
          {ctx.user?.username
            ? `You are logged in as user ${ctx.user.username}`
            : "You are not logged in"}
        </p>
      </div>
    </Layout>
  );
}
