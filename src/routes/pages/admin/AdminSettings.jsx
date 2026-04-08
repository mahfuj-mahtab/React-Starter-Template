import React, { useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { adminApi } from "@/lib/api/endpoints.js";
import { Card } from "@/components/ui/Card.jsx";
import { Input } from "@/components/ui/Input.jsx";
import { Button } from "@/components/ui/Button.jsx";
import { getErrorMessage } from "@/lib/api/getErrorMessage.js";

export default function AdminSettings() {
  const settingsQuery = useQuery({
    queryKey: ["admin", "settings"],
    queryFn: adminApi.getSettings,
  });

  const { register, handleSubmit, reset, formState } = useForm({
    defaultValues: { supportEmail: "", maintenanceMode: "" },
  });

  useEffect(() => {
    const s = settingsQuery.data?.settings ?? settingsQuery.data;
    if (s) {
      reset({
        supportEmail: s.supportEmail || "",
        maintenanceMode: s.maintenanceMode ? "on" : "",
      });
    }
  }, [settingsQuery.data, reset]);

  const mutation = useMutation({
    mutationFn: adminApi.updateSettings,
    onSuccess: () => toast.success("Settings saved"),
    onError: (e) => toast.error(getErrorMessage(e, "Failed to save settings")),
  });

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Admin settings</h1>
        <p className="text-sm text-slate-600">Backed by `GET/PUT /admin/settings`.</p>
      </div>

      <Card className="p-4">
        {settingsQuery.isLoading ? (
          <div className="text-sm text-slate-600">Loading…</div>
        ) : settingsQuery.error ? (
          <div className="text-sm text-red-700">Failed to load settings</div>
        ) : (
          <form
            className="space-y-4"
            onSubmit={handleSubmit((values) =>
              mutation.mutate({
                supportEmail: values.supportEmail,
                maintenanceMode: values.maintenanceMode === "on",
              }),
            )}
          >
            <Input
              label="Support email"
              placeholder="support@company.com"
              {...register("supportEmail")}
            />
            <Input
              label="Maintenance mode (type `on`)"
              placeholder="Leave empty for off"
              hint="This is a simple example input; change to a toggle if you prefer."
              {...register("maintenanceMode")}
            />
            <Button type="submit" loading={mutation.isPending || formState.isSubmitting}>
              Save
            </Button>
          </form>
        )}
      </Card>
    </div>
  );
}
