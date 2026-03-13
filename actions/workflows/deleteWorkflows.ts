"use server";

import prisma from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function DeleteWorkflow(id: string) 
{
    const user = await currentUser();
    const userId = user?.id;

    if (!userId) {
        throw new Error("unauthenticated");
    }

    await prisma.workflow.deleteMany({
        where: {
            id,
            userId,
        },
    });


    revalidatePath("/workflows")

}