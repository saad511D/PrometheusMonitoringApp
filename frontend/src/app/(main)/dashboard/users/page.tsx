import { UsersTable } from "./_components/users-table";

export default function UsersPage() {
    return (
        <div className="container mx-auto py-10">
            <h1 className="text-2xl font-bold mb-4">User Management</h1>
            <UsersTable />
        </div>
    );
}
