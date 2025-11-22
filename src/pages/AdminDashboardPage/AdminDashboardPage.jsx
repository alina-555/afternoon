"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

function AdminDashboardPage() {
  const stats = [
    { title: "Users", value: "1,240" },
    { title: "Sales", value: "$9,820" },
    { title: "Visitors", value: "18,200" },
    { title: "Conversions", value: "4.3%" },
  ]

  const recent = [
    { id: 1, user: "John Doe", action: "Purchased Plan A", date: "Nov 12, 2025" },
    { id: 2, user: "Anna Smith", action: "Updated Profile", date: "Nov 12, 2025" },
    { id: 3, user: "Robert Lee", action: "Added new user", date: "Nov 11, 2025" },
  ]

  return (
    <div className="flex min-h-screen bg-muted/20">
      {/* Main Content */}
      <div className="flex flex-col flex-1">
        <main className="flex-1 !p-6 md:!p-10">
          {/* Dashboard Title */}
          <h1 className="text-3xl font-bold !mb-8 text-gray-900 dark:text-gray-100">
            Admin Dashboard
          </h1>

          {/* Stats Section */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 !mb-10">
            {stats.map((s) => (
              <Card
                key={s.title}
                className="transition-transform hover:scale-105 hover:shadow-lg !p-5"
              >
                <CardHeader className="!pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {s.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{s.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Activity */}
          <Card className="shadow-sm ">
            <CardHeader className="!p-3">
              <CardTitle className="text-xl font-semibold">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50 ">
                    <TableHead className="font-semibold !p-5">User</TableHead>
                    <TableHead className="font-semibold !p-5">Action</TableHead>
                    <TableHead className="font-semibold !p-5 text-right">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recent.map((r) => (
                    <TableRow
                      key={r.id}
                      className="hover:bg-muted/30 transition-colors"
                    >
                      <TableCell className="font-medium !p-3">{r.user}</TableCell>
                      <TableCell className='!p-3'>{r.action}</TableCell>
                      <TableCell className="text-right text-sm text-muted-foreground !p-3">
                        {r.date}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}

export default AdminDashboardPage