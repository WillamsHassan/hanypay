import { TransactionHistory as TransactionHistoryType, transactionHistoryColumns } from "@/components/table/columns"
import { DataTable } from "@/components/table/data-table"

async function getData(): Promise<TransactionHistoryType[]> {
  // Fetch data from your API here.
  return [
    {
      id: "728ed52f",
      type: "recharge",
      wallet: "1245 5485 5123 4587",
      amount: 18,
      status: "success",
    },
    {
      id: "728ed52f",
      type: "withdrawal",
      wallet: "1245 5485 5123 4587",
      amount: 100,
      status: "success",
    },
    {
      id: "728ed52f",
      type: "transfer",
      wallet: "1245 5485 5123 4587",
      amount: 250,
      status: "failed",
    }
  ]
}

export default async function TransactionHistory() {
  const data = await getData()

  return (
    <div className="tracking-wide space-y-7">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">
          Transaction History
        </h2>
        <p className="text-gray-600">
          View all your recent transactions including recharges, withdrawals, and transfers.
        </p>
      </div>
      <div className="container mx-auto">
        <DataTable columns={transactionHistoryColumns} data={data} />
      </div>
    </div>
  )
}
