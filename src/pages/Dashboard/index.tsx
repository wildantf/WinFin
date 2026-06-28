import AppLayout from "@/components/layout/AppLayout";

import {
  BottomSheet,
  Button,
  Card,
  Input,
} from "@/components/ui";
import TransactionForm from "@/features/transaction/components/TransactionForm";
import FloatingActionButton from "@/components/ui/FloatingActionButton";

import useDisclosure from "@/hooks/useDisclosure"
import useFinance from "@/hooks/useFinance";
import DashboardContent from "@/features/dashboard/pages/Dashboard";

export default function Dashboard() {
  const transactionSheet = useDisclosure();
  const {
    transactions,
    categories,
    loading,
    refresh,
  } = useFinance();

  console.log('Finance Transaction', transactions);
  console.log('Finance Categories', categories);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <AppLayout
        title="Dashboard"
        fab={{
          onClick: transactionSheet.open,
        }}>

        <Card>
          <h2 className="text-xl font-semibold">
            Halo 👋
          </h2>
          <p className="text-gray-500">
            Selamat datang di WinFin
          </p>
        </Card>
        <DashboardContent />
        <button
          onClick={async () => {
            await refresh();
            console.log("Refreshed");
          }}
        >
          Refresh
        </button>
      </AppLayout>

      <FloatingActionButton
      // onClick={() => transactionSheet.open()}
      >
        Add
      </FloatingActionButton>

      <BottomSheet
        disclosure={transactionSheet}
        title="Tambah Transaksi">
        <TransactionForm
        />
      </BottomSheet>
    </>
  );
}