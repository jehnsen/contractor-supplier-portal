'use client'

import Link from 'next/link'
import { DashboardHeader } from '@/components/dashboard-header'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Download, Filter } from 'lucide-react'

// Mock transaction data
const TRANSACTIONS = [
  {
    date: '2025-02-11',
    referenceNo: 'SO-1023',
    type: 'Order',
    description: 'Portland Cement & Sand Delivery',
    debit: 45000,
    credit: 0,
  },
  {
    date: '2025-02-10',
    referenceNo: 'PMT-0892',
    type: 'Payment',
    description: 'Bank Transfer Payment',
    debit: 0,
    credit: 60000,
  },
  {
    date: '2025-02-10',
    referenceNo: 'SO-1022',
    type: 'Order',
    description: 'Elastoseal & Rebar Order',
    debit: 78500,
    credit: 0,
  },
  {
    date: '2025-02-09',
    referenceNo: 'PMT-0891',
    type: 'Payment',
    description: 'Check Payment',
    debit: 0,
    credit: 50000,
  },
  {
    date: '2025-02-09',
    referenceNo: 'SO-1021',
    type: 'Order',
    description: 'Construction Materials',
    debit: 12300,
    credit: 0,
  },
  {
    date: '2025-02-08',
    referenceNo: 'SO-1020',
    type: 'Order',
    description: 'Gravel & Foundation Materials',
    debit: 35200,
    credit: 0,
  },
  {
    date: '2025-02-07',
    referenceNo: 'PMT-0890',
    type: 'Payment',
    description: 'Online Payment',
    debit: 0,
    credit: 75000,
  },
]

export default function StatementPage() {
  const totalDebits = TRANSACTIONS.reduce((sum, t) => sum + t.debit, 0)
  const totalCredits = TRANSACTIONS.reduce((sum, t) => sum + t.credit, 0)
  const balance = totalDebits - totalCredits

  const handleDownloadPDF = () => {
    alert('Downloading Statement of Account PDF...')
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="mx-auto max-w-4xl px-4 py-6 space-y-4">
        {/* Back Button */}
        <Link href="/">
          <Button
            variant="ghost"
            size="sm"
            className="mb-2 pl-0 text-accent font-semibold"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>

        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Statement of Account</h1>
          <p className="text-sm text-muted-foreground">
            Engr. Juan Cruz · February 2025
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Card className="p-4 border-l-4 border-l-accent">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Total Orders
            </p>
            <p className="text-2xl font-bold mt-2">
              ₱{totalDebits.toLocaleString()}
            </p>
          </Card>
          <Card className="p-4 border-l-4 border-l-green-500">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Total Payments
            </p>
            <p className="text-2xl font-bold mt-2">
              ₱{totalCredits.toLocaleString()}
            </p>
          </Card>
          <Card className="p-4 border-l-4 border-l-blue-500">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Outstanding Balance
            </p>
            <p className="text-2xl font-bold mt-2">
              ₱{balance.toLocaleString()}
            </p>
          </Card>
        </div>

        {/* Filter and Download */}
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button
            onClick={handleDownloadPDF}
            size="sm"
            className="gap-2 ml-auto bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </Button>
        </div>

        {/* Transactions Table */}
        <Card className="overflow-hidden border">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-primary/5">
                <TableRow>
                  <TableHead className="font-bold w-24">Date</TableHead>
                  <TableHead className="font-bold">Reference #</TableHead>
                  <TableHead className="font-bold w-20">Type</TableHead>
                  <TableHead className="font-bold">Description</TableHead>
                  <TableHead className="font-bold text-right w-28">Debit</TableHead>
                  <TableHead className="font-bold text-right w-28">Credit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {TRANSACTIONS.map((transaction, index) => (
                  <TableRow
                    key={index}
                    className={
                      index % 2 === 0
                        ? 'bg-muted/30 hover:bg-muted/50'
                        : 'hover:bg-muted/30'
                    }
                  >
                    <TableCell className="font-mono text-sm">
                      {new Date(transaction.date).toLocaleDateString('en-PH', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </TableCell>
                    <TableCell className="font-bold text-sm">
                      {transaction.referenceNo}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          transaction.type === 'Payment' ? 'secondary' : 'default'
                        }
                        className={
                          transaction.type === 'Payment'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-accent/20 text-accent-foreground'
                        }
                      >
                        {transaction.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">
                      {transaction.description}
                    </TableCell>
                    <TableCell className="text-right font-bold text-sm">
                      {transaction.debit > 0
                        ? `₱${transaction.debit.toLocaleString()}`
                        : '—'}
                    </TableCell>
                    <TableCell className="text-right font-bold text-sm text-green-600">
                      {transaction.credit > 0
                        ? `₱${transaction.credit.toLocaleString()}`
                        : '—'}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow className="bg-primary/10 font-bold">
                  <TableCell colSpan={4} className="text-right font-bold">
                    TOTALS
                  </TableCell>
                  <TableCell className="text-right font-bold">
                    ₱{totalDebits.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right font-bold text-green-600">
                    ₱{totalCredits.toLocaleString()}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </Card>

        {/* Summary Footer */}
        <Card className="p-4 bg-gradient-to-r from-primary/5 to-transparent border-l-4 border-l-primary">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="font-semibold">Outstanding Balance:</span>
              <span className="font-bold text-lg">₱{balance.toLocaleString()}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              This statement covers all transactions for the current billing period.
              For inquiries, please contact our accounts department.
            </p>
          </div>
        </Card>
      </main>
    </div>
  )
}
