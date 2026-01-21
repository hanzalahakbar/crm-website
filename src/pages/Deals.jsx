import { useState } from 'react'
import { PlusIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import Layout from '../components/layout/Layout'
import { Card, Button, Table, TablePagination, Modal, Badge } from '../components/common'
import { DealForm } from '../components/forms'

const mockDeals = [
  { id: 1, title: 'Website Redesign', value: 15000, stage: 'Proposal', priority: 'High', contact: 'John Smith', expectedClose: '2024-02-15' },
  { id: 2, title: 'Mobile App MVP', value: 25000, stage: 'Qualified', priority: 'Medium', contact: 'Sarah Johnson', expectedClose: '2024-03-01' },
  { id: 3, title: 'E-commerce Platform', value: 45000, stage: 'Negotiation', priority: 'High', contact: 'Michael Brown', expectedClose: '2024-02-28' },
  { id: 4, title: 'CRM Integration', value: 12000, stage: 'Lead', priority: 'Low', contact: 'Emily Davis', expectedClose: '2024-04-15' },
  { id: 5, title: 'Data Migration', value: 8000, stage: 'Won', priority: 'Medium', contact: 'David Wilson', expectedClose: '2024-01-20' },
  { id: 6, title: 'API Development', value: 32000, stage: 'Proposal', priority: 'High', contact: 'Lisa Anderson', expectedClose: '2024-02-20' },
]

const Deals = () => {
  const [deals] = useState(mockDeals)
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedDeal, setSelectedDeal] = useState(null)

  const filteredDeals = deals.filter(deal =>
    deal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    deal.contact.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const columns = [
    { key: 'title', label: 'Deal', sortable: true },
    {
      key: 'value',
      label: 'Value',
      sortable: true,
      render: (value) => (
        <span className="font-semibold text-primary-600 dark:text-primary-400">
          ${value.toLocaleString()}
        </span>
      ),
    },
    {
      key: 'stage',
      label: 'Stage',
      render: (value) => {
        const variants = {
          Lead: 'info',
          Qualified: 'primary',
          Proposal: 'warning',
          Negotiation: 'warning',
          Won: 'success',
          Lost: 'error',
        }
        return <Badge variant={variants[value]} dot>{value}</Badge>
      },
    },
    {
      key: 'priority',
      label: 'Priority',
      render: (value) => {
        const variants = {
          High: 'error',
          Medium: 'warning',
          Low: 'success',
        }
        return <Badge variant={variants[value]}>{value}</Badge>
      },
    },
    { key: 'contact', label: 'Contact', sortable: true },
    { key: 'expectedClose', label: 'Expected Close', sortable: true },
  ]

  const handleRowClick = (deal) => {
    setSelectedDeal(deal)
    setIsModalOpen(true)
  }

  const handleAddDeal = () => {
    setSelectedDeal(null)
    setIsModalOpen(true)
  }

  const totalValue = deals.reduce((sum, deal) => sum + deal.value, 0)

  return (
    <Layout>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50">
            Deals
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Track and manage your sales deals
          </p>
        </div>
        <Button icon={PlusIcon} onClick={handleAddDeal}>
          Add Deal
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <Card>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">Total Deals</p>
          <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mt-1">{deals.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">Total Value</p>
          <p className="text-2xl font-bold text-primary-600 dark:text-primary-400 mt-1">${totalValue.toLocaleString()}</p>
        </Card>
        <Card>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">Won Deals</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
            {deals.filter(d => d.stage === 'Won').length}
          </p>
        </Card>
      </div>

      {/* Search */}
      <Card className="mb-6">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type="text"
            placeholder="Search deals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="
              w-full pl-10 pr-4 py-2 rounded-lg text-sm
              bg-neutral-100 dark:bg-neutral-800
              border border-transparent
              text-neutral-900 dark:text-neutral-100
              placeholder-neutral-400 dark:placeholder-neutral-500
              focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
              transition-colors duration-150
            "
          />
        </div>
      </Card>

      {/* Deals Table */}
      <Card padding={false}>
        <Table
          columns={columns}
          data={filteredDeals}
          onRowClick={handleRowClick}
        />
        <TablePagination
          currentPage={currentPage}
          totalPages={2}
          onPageChange={setCurrentPage}
          totalItems={filteredDeals.length}
          itemsPerPage={10}
        />
      </Card>

      {/* Deal Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedDeal ? 'Edit Deal' : 'Add New Deal'}
        size="lg"
      >
        <DealForm
          initialValues={selectedDeal || {}}
          onSubmit={(values) => {
            console.log('Deal saved:', values)
            setIsModalOpen(false)
          }}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </Layout>
  )
}

export default Deals
