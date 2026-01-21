import Layout from '../components/layout/Layout'
import { Card, StatCard } from '../components/common'
import {
  UsersIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
} from '@heroicons/react/24/outline'

const Reports = () => {
  const stats = [
    { title: 'Total Revenue', value: '$284,390', change: '+12.5%', changeType: 'positive', icon: CurrencyDollarIcon },
    { title: 'New Contacts', value: '142', change: '+8.2%', changeType: 'positive', icon: UsersIcon },
    { title: 'Deals Closed', value: '38', change: '+15.3%', changeType: 'positive', icon: ChartBarIcon },
    { title: 'Conversion Rate', value: '24.8%', change: '-2.1%', changeType: 'negative', icon: ArrowTrendingUpIcon },
  ]

  const monthlyData = [
    { month: 'Jan', revenue: 42000, deals: 8 },
    { month: 'Feb', revenue: 38000, deals: 6 },
    { month: 'Mar', revenue: 55000, deals: 12 },
    { month: 'Apr', revenue: 47000, deals: 9 },
    { month: 'May', revenue: 62000, deals: 14 },
    { month: 'Jun', revenue: 58000, deals: 11 },
  ]

  const topDeals = [
    { name: 'E-commerce Platform', value: 45000, contact: 'Michael Brown', stage: 'Negotiation' },
    { name: 'API Development', value: 32000, contact: 'Sarah Johnson', stage: 'Won' },
    { name: 'Mobile App MVP', value: 25000, contact: 'John Smith', stage: 'Qualified' },
    { name: 'Cloud Setup', value: 18000, contact: 'Emily Davis', stage: 'Won' },
    { name: 'Website Redesign', value: 15000, contact: 'David Wilson', stage: 'Proposal' },
  ]

  return (
    <Layout>
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50">
          Reports
        </h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
          Analytics and insights for your CRM
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Revenue Chart Placeholder */}
        <Card title="Monthly Revenue" subtitle="Revenue trend over the last 6 months">
          <div className="h-64 flex items-end justify-between gap-2 pt-4">
            {monthlyData.map((data) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-primary-500 rounded-t-md transition-all hover:bg-primary-600"
                  style={{ height: `${(data.revenue / 70000) * 200}px` }}
                />
                <span className="text-xs text-neutral-500 dark:text-neutral-400">{data.month}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Deals by Stage */}
        <Card title="Deals by Stage" subtitle="Current pipeline distribution">
          <div className="space-y-4 pt-4">
            {[
              { stage: 'Lead', count: 12, color: 'bg-blue-500', percent: 25 },
              { stage: 'Qualified', count: 8, color: 'bg-purple-500', percent: 17 },
              { stage: 'Proposal', count: 15, color: 'bg-yellow-500', percent: 31 },
              { stage: 'Negotiation', count: 6, color: 'bg-orange-500', percent: 12 },
              { stage: 'Won', count: 7, color: 'bg-green-500', percent: 15 },
            ].map((item) => (
              <div key={item.stage}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    {item.stage}
                  </span>
                  <span className="text-sm text-neutral-500 dark:text-neutral-400">
                    {item.count} deals ({item.percent}%)
                  </span>
                </div>
                <div className="w-full h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} rounded-full transition-all`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top Deals Table */}
      <Card title="Top Deals" subtitle="Highest value deals in your pipeline">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-700">
                <th className="text-left py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase">
                  Deal
                </th>
                <th className="text-left py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase">
                  Value
                </th>
                <th className="text-left py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase hidden sm:table-cell">
                  Contact
                </th>
                <th className="text-left py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase">
                  Stage
                </th>
              </tr>
            </thead>
            <tbody>
              {topDeals.map((deal, index) => (
                <tr
                  key={index}
                  className="border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors"
                >
                  <td className="py-3 text-sm text-neutral-900 dark:text-neutral-100">
                    {deal.name}
                  </td>
                  <td className="py-3 text-sm font-semibold text-primary-600 dark:text-primary-400">
                    ${deal.value.toLocaleString()}
                  </td>
                  <td className="py-3 text-sm text-neutral-500 dark:text-neutral-400 hidden sm:table-cell">
                    {deal.contact}
                  </td>
                  <td className="py-3">
                    <span className={`
                      px-2 py-1 text-xs font-medium rounded-full
                      ${deal.stage === 'Won' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : ''}
                      ${deal.stage === 'Negotiation' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' : ''}
                      ${deal.stage === 'Proposal' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : ''}
                      ${deal.stage === 'Qualified' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' : ''}
                    `}>
                      {deal.stage}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Layout>
  )
}

export default Reports
