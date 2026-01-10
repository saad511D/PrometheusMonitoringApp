"use client";

import { useState } from "react";
import { MoreHorizontal, Pencil, Trash } from "lucide-react";
import { Row, Table } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EditUserDialog } from "./edit-user-dialog";
import { User } from "./schema";

interface UserActionsProps<TData> {
    row: Row<TData>;
    table: Table<TData>;
}

export function UserActions<TData>({ row, table }: UserActionsProps<TData>) {
    const user = row.original as User;
    const [showEditDialog, setShowEditDialog] = useState(false);

    // Helper to type safety meta
    const meta = table.options.meta as {
        deleteUser?: (id: number) => void;
        fetchUsers?: () => void;
    };

    const handleDelete = () => {
        meta.deleteUser?.(user.id);
    };

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setShowEditDialog(true)}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        className="text-destructive focus:text-destructive"
                        onClick={handleDelete}
                    >
                        <Trash className="mr-2 h-4 w-4" />
                        Delete
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <EditUserDialog
                user={user}
                open={showEditDialog}
                onOpenChange={setShowEditDialog}
                onUserUpdated={() => {
                    meta.fetchUsers?.();
                }}
            />
        </>
    );
}
