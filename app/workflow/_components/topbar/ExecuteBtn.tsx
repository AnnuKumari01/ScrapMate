"use client";

import { RunWorkflow } from '@/actions/workflows/runWorkflow';
import useExecutionPlan from '@/components/hooks/useExecutionPlan';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useMutation } from '@tanstack/react-query';
import { PlayIcon } from 'lucide-react';
import React from 'react'

export default function ExecuteBtn({ workflowId }: { workflowId: string}) {
  const generate = useExecutionPlan();

  const mutation = useMutation({
    mutationFn: RunWorkflow,
    onSuccess: () => {
      toast.success("Execution started", {id: "flow-execution"})
    },
    onError: () => {
      toast.error("Something went wrong", {id: "flow-execution"})
    }
  })
  return (
    <Button 
    variant={"outline"}
    className="flex items-center gap-2" 
    onClick={() => {
      const plan = generate();
      console.log("--- plan ---");
      console.table(plan);
    }}
    >
      <PlayIcon size={16} className="stroke-orange-400" />
      Execute
    </Button>
  );
}