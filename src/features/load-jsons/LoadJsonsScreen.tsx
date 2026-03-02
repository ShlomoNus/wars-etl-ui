import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  loadJsons,
  loadPapers,
  type RecordType,
  RECORD_TYPES,
} from "@/lib/api.ts";

export function LoadJsonsScreen() {
  const [recordType, setRecordType] = useState<RecordType | "">("");

  const loadJsonsMutation = useMutation({
    mutationFn: async (type: RecordType) => {
      if (type === "papers") {
        return loadPapers();
      }
      return loadJsons(type);
    },
  });

  const handleLoad = () => {
    if (!recordType) return;
    loadJsonsMutation.mutate(recordType as RecordType);
  };

  return (
    <div className="flex flex-wrap items-end gap-6 p-6" dir="rtl">
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium" htmlFor="record-type">
          סוג רשומה
        </label>
        <Select
          value={recordType || undefined}
          onValueChange={(value) => setRecordType(value as RecordType)}
        >
          <SelectTrigger id="record-type" className="min-w-[10rem]">
            <SelectValue placeholder="בחר סוג" />
          </SelectTrigger>
          <SelectContent>
            {RECORD_TYPES.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Button
        onClick={handleLoad}
        disabled={!recordType || loadJsonsMutation.isPending}
      >
        {loadJsonsMutation.isPending ? "טוען..." : "load jsons to elastic"}
      </Button>
      {loadJsonsMutation.isError && (
        <p className="text-destructive text-sm">
          שגיאה: {(loadJsonsMutation.error as Error).message}
        </p>
      )}
      {loadJsonsMutation.isSuccess && (
        <p className="text-muted-foreground text-sm">הושלם בהצלחה</p>
      )}
    </div>
  );
}
