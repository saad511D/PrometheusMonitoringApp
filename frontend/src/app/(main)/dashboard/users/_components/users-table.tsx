"use client";

import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { toast } from "sonner";
import {
    getCoreRowModel,
    useReactTable,
    getPaginationRowModel,
    getSortedRowModel,
    getFilteredRowModel,
    SortingState,
    ColumnFiltersState,
    VisibilityState,
    RowSelectionState,
} from "@tanstack/react-table";

import { DataTable } from "@/components/data-table/data-table";
import { DataTablePagination } from "@/components/data-table/data-table-pagination"; // Assuming this exists based on usage in default/page
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { columns } from "./columns";
import { User } from "./schema";
import { AddUserDialog } from "./add-user-dialog";

export function UsersTable() {
    const [data, setData] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    // Table state
    const [sorting, setSorting] = useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

    const fetchUsers = useCallback(async () => {
        try {
            setLoading(true);
            const response = await axios.get("http://localhost:4002/users");
            setData(response.data);
        } catch (error) {
            console.error(error);
            toast.error("Failed to fetch users");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const deleteUser = async (id: number) => {
        try {
            await axios.delete(`http://localhost:4002/users/${id}`);
            toast.success("User deleted");
            fetchUsers();
        } catch (error) {
            console.error(error);
            toast.error("Failed to delete user");
        }
    };

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
        },
        meta: {
            deleteUser, // Passing delete function to columns
            fetchUsers,
        } as any, // casting to any to avoid strict meta typing issues if not extended globally
    });

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Input
                        placeholder="Filter names..."
                        value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
                        onChange={(event) =>
                            table.getColumn("name")?.setFilterValue(event.target.value)
                        }
                        className="max-w-sm"
                    />
                </div>
                <AddUserDialog onUserAdded={fetchUsers} />
            </div>

            <div className="rounded-md border">
                {/* We use the generic DataTable component but we might need to verify props. 
            The one in @/components/data-table/data-table often takes `table` directly 
            OR `data` and `columns`. 
            Based on previous file view: 
            export function DataTable<TData, TValue>({ table, columns, ... }) 
        */}
                <DataTable table={table} columns={columns} />
            </div>

            <div className="flex items-center justify-end space-x-2 py-4">
                {/* Simple pagination if the component isn't available or compatible */}
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => table.previousPage()}
                    disabled={!table.getCanPreviousPage()}
                >
                    Previous
                </Button>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => table.nextPage()}
                    disabled={!table.getCanNextPage()}
                >
                    Next
                </Button>
            </div>
        </div>
    );
}
