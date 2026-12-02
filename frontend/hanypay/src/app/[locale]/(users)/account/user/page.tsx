import { Card, CardContent } from "@/components/ui/card"
import { CreditCard, ArrowUpRight, List, Wallet2 } from "lucide-react"
import Link from "next/link"


const wallets = [
    { "number": "012345678912345", "divise": "AKL", "balance": 1.0007 },
    { "number": "987458612312354", "divise": "USD", "balance": 26.01 },
    { "number": "789652314591278", "divise": "XAF", "balance": 15789.00 },
]

const accountItems = [
    {
        title: "Recharge",
        url: "/account/user/recharge",
        icon: CreditCard,
    },
    {
        title: "Widthdrawal",
        url: "/account/user/withdrawal",
        icon: CreditCard,
    },
    {
        title: "Transfer",
        url: "/account/user/transfer",
        icon: ArrowUpRight,
    },
    {
        title: "History",
        url: "/account/user/transactions",
        icon: List,
    },
]


export default function UserAccount() {
    return (
        <div className="tracking-wide space-y-10">
            <section className="space-y-10">
                <div className="space-y-2">
                    <h2 className="text-2xl font-bold">
                        Your balance
                    </h2>
                    <p className="text-gray-600">
                        This is your available AK LUMI balance for transfers, withdrawals, and recharges.
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
                    {
                        wallets.map((wallet) => (
                            <Card key={wallet.number} className="">
                                <CardContent className="space-y-7">
                                    <div className="flex items-center justify-between">
                                        <Wallet2 className="text-primary" />
                                        <div>
                                            {wallet.number}
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between font-bold">
                                        <div className="text-lg">{wallet.balance}</div>
                                        <div className="text-xl">
                                            {wallet.divise}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    }
                </div>
            </section>
            <section className="space-y-10">
                <div className="space-y-2">
                    <h2 className="text-2xl font-bold">
                        Your transactions
                    </h2>
                    <p className="text-gray-600">
                        Make your transactions: top-ups, withdrawals and transfers.
                    </p>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                    {
                        accountItems.map((item) => (
                            <Link href={item.url} key={item.title}>
                                <Card className="hover:bg-gray-100">
                                    <CardContent className="flex items-center justify-center flex-col bg-gray-800 text-white rounded-xl mx-5 lg:mx-15 py-5">
                                        <item.icon className="text-primary rounded-full size-10 bg-white p-1.5" />
                                        <h4 className="text-center font-semibold">
                                            {item.title}
                                        </h4>
                                    </CardContent>
                                </Card>
                            </Link>

                        ))
                    }
                </div>
            </section>
        </div>
    )
}