"use server";

import prisma from "@/lib/prisma";
import { createWorkflowSchema, createWorkflowSchemaType } from "@/schema/workflow";
import { WorkflowStatus } from "@/types/workflow";
import { auth } from "@clerk/nextjs/server";
import { TaskType } from "@/types/task";
import { CreateFlowNode } from "@/lib/workflow/createFlowNode";

export async function CreateWorkflow(form: createWorkflowSchemaType) {
    const { success, data } = createWorkflowSchema.safeParse(form);
    if (!success) {
        throw new Error("invalid form data");
    }

    const { userId } = await auth();

    if (!userId) {
        throw new Error("unauthenticated");
    }

    // Serialize and deserialize to ensure plain objects only
    const flowNode = JSON.parse(JSON.stringify(CreateFlowNode(TaskType.LAUNCH_BROWSER)));
    
    const initialFlow = {
        nodes: [flowNode],
        edges: [],
    };

    const result = await prisma.workflow.create({
        data: {
            userId,
            status: WorkflowStatus.DRAFT,
            definition: JSON.stringify(initialFlow),
            name: data.name,
            description: data.description,
        },
    });

    if (!result) {
        throw new Error("failed to create workflow");
    }

    return JSON.parse(JSON.stringify(result));
}