import type { Metadata } from "next";
import { customers } from "@/lib/data";
import { PageHeader } from "@/components/dashboard/page-header";
import { CustomersTable } from "./customers-table";

export const metadata: Metadata = { title: "Customers" };

export default function CustomersPage() {
  return (
    <>
      <PageHeader title="Customers" description="Manage your customers and their subscriptions." />
      <CustomersTable customers={customers} />
    </>
  );
}
