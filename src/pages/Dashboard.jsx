import { useState } from 'react'
import {
  UsersIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
  PlusIcon,
} from '@heroicons/react/24/outline'

import Layout from '../components/layout/Layout'
import Card, { StatCard } from '../components/common/Card'
import Button from '../components/common/Button'
import Table, { TablePagination } from '../components/common/Table'
import Modal, { ModalFooter } from '../components/common/Modal'
import KanbanBoard from '../components/kanban/KanbanBoard'

// Mock data
const mockStats = [
  { title: 'Total Contacts', value: '2,847', change: '+12.5% from last month', changeType: 'positive', icon: UsersIcon },
  { title: 'Active Deals', value: '142', change: '+3.2% from last month', changeType: 'positive', icon: CurrencyDollarIcon },
  { title: 'Revenue', value: '$284,390', change: '-2.1% from last month', changeType: 'negative', icon: ChartBarIcon },
  { title: 'Conversion Rate', value: '24.8%', change: '+4.3% from last month', changeType: 'positive', icon: ArrowTrendingUpIcon },
]

const mockContacts = [
  { id: 1, name: 'John Smith', email: 'john@acme.com', company: 'Acme Inc', status: 'Active', value: '$12,400' },
  { id: 2, name: 'Sarah Johnson', email: 'sarah@techcorp.io', company: 'TechCorp', status: 'Lead', value: '$8,200' },
  { id: 3, name: 'Michael Brown', email: 'michael@startup.co', company: 'Startup Co', status: 'Active', value: '$24,100' },
  { id: 4, name: 'Emily Davis', email: 'emily@bigco.com', company: 'BigCo', status: 'Inactive', value: '$5,600' },
  { id: 5, name: 'David Wilson', email: 'david@enterprise.io', company: 'Enterprise', status: 'Lead', value: '$18,900' },
]

const mockKanbanColumns = [
  {
    id: 'lead',
    title: 'Lead',
    cards: [
      { id: 'card-1', title: 'Website Redesign', description: 'Complete website overhaul for client', value: 15000, priority: 'high', assignee: 'John' },
      { id: 'card-2', title: 'Mobile App MVP', description: 'Initial mobile application development', value: 25000, priority: 'medium', assignee: 'Sarah' },
    ],
  },
  {
    id: 'qualified',
    title: 'Qualified',
    cards: [
      { id: 'card-3', title: 'E-commerce Platform', description: 'Full e-commerce solution with payment integration', value: 45000, priority: 'high', assignee: 'Mike' },
    ],
  },
  {
    id: 'proposal',
    title: 'Proposal',
    cards: [
      { id: 'card-4', title: 'CRM Integration', description: 'Integrate existing CRM with new systems', value: 12000, priority: 'low', assignee: 'Emily' },
      { id: 'card-5', title: 'Data Migration', description: 'Migrate legacy data to new platform', value: 8000, priority: 'medium', assignee: 'John' },
    ],
  },
  {
    id: 'won',
    title: 'Won',
    cards: [
      { id: 'card-6', title: 'API Development', description: 'Custom API development project', value: 32000, priority: 'high', assignee: 'Sarah' },
    ],
  },
]

const Dashboard = () => {
  const [contacts] = useState(mockContacts)
  const [kanbanColumns, setKanbanColumns] = useState(mockKanbanColumns)
  const [currentPage, setCurrentPage] = useState(1)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedContact, setSelectedContact] = useState(null)

  // Table columns configuration
  const tableColumns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'company', label: 'Company', sortable: true },
    {
      key: 'status',
      label: 'Status',
      render: (value) => {
        const colors = {
          Active: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
          Lead: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
          Inactive: 'bg-neutral-100 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-400',
        }
        return (
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${colors[value]}`}>
            {value}
          </span>
        )
      },
    },
    { key: 'value', label: 'Value', sortable: true },
  ]

  // Handle drag end for Kanban
  const handleDragEnd = (result) => {
    if (!result.destination) return

    const { source, destination } = result

    // Moving within the same column
    if (source.droppableId === destination.droppableId) {
      const column = kanbanColumns.find((col) => col.id === source.droppableId)
      const newCards = Array.from(column.cards)
      const [removed] = newCards.splice(source.index, 1)
      newCards.splice(destination.index, 0, removed)

      setKanbanColumns(
        kanbanColumns.map((col) =>
          col.id === source.droppableId ? { ...col, cards: newCards } : col
        )
      )
    } else {
      // Moving between columns
      const sourceColumn = kanbanColumns.find((col) => col.id === source.droppableId)
      const destColumn = kanbanColumns.find((col) => col.id === destination.droppableId)
      const sourceCards = Array.from(sourceColumn.cards)
      const destCards = Array.from(destColumn.cards)
      const [removed] = sourceCards.splice(source.index, 1)
      destCards.splice(destination.index, 0, removed)

      setKanbanColumns(
        kanbanColumns.map((col) => {
          if (col.id === source.droppableId) return { ...col, cards: sourceCards }
          if (col.id === destination.droppableId) return { ...col, cards: destCards }
          return col
        })
      )
    }
  }

  const handleRowClick = (contact) => {
    setSelectedContact(contact)
    setIsModalOpen(true)
  }

  return (
    <Layout>
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50">
            Dashboard
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Welcome back! Here's what's happening with your CRM.
          </p>
        </div>
        <Button icon={PlusIcon}>
          Add Contact
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {mockStats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Contacts Table */}
        <Card
          className="lg:col-span-2"
          title="Recent Contacts"
          subtitle="Your latest contact activity"
          action={
            <Button variant="ghost" size="sm">
              View all
            </Button>
          }
          padding={false}
        >
          <Table
            columns={tableColumns}
            data={contacts}
            onRowClick={handleRowClick}
          />
          <TablePagination
            currentPage={currentPage}
            totalPages={5}
            onPageChange={setCurrentPage}
            totalItems={47}
            itemsPerPage={10}
          />
        </Card>

        {/* Activity Card */}
        <Card title="Recent Activity">
          <div className="space-y-4">
            {[
              { action: 'New deal created', item: 'Website Redesign', time: '5 min ago' },
              { action: 'Contact updated', item: 'John Smith', time: '1 hour ago' },
              { action: 'Deal moved to Won', item: 'API Development', time: '2 hours ago' },
              { action: 'New contact added', item: 'Sarah Johnson', time: '3 hours ago' },
            ].map((activity, i) => (
              <div
                key={i}
                className="flex items-start gap-3 pb-4 border-b border-neutral-100 dark:border-neutral-700 last:border-0 last:pb-0"
              >
                <div className="w-2 h-2 mt-2 rounded-full bg-primary-500" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-neutral-900 dark:text-neutral-100">
                    {activity.action}
                  </p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {activity.item}
                  </p>
                  <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Kanban Board */}
      <Card
        title="Deal Pipeline"
        subtitle="Drag and drop deals between stages"
        action={
          <Button variant="outline" size="sm" icon={PlusIcon}>
            New Deal
          </Button>
        }
      >
        <KanbanBoard
          columns={kanbanColumns}
          onDragEnd={handleDragEnd}
          onCardClick={(card) => console.log('Card clicked:', card)}
          onAddCard={(columnId) => console.log('Add card to:', columnId)}
        />
      </Card>

      {/* Contact Detail Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Contact Details"
        description="View and manage contact information"
        size="md"
      >
        {selectedContact && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary-500 flex items-center justify-center text-2xl font-bold text-white">
                {selectedContact.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
                  {selectedContact.name}
                </h3>
                <p className="text-sm text-neutral-500">{selectedContact.company}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
              <div>
                <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                  Email
                </p>
                <p className="text-sm text-neutral-900 dark:text-neutral-100 mt-1">
                  {selectedContact.email}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                  Status
                </p>
                <p className="text-sm text-neutral-900 dark:text-neutral-100 mt-1">
                  {selectedContact.status}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                  Deal Value
                </p>
                <p className="text-sm font-semibold text-primary-600 dark:text-primary-400 mt-1">
                  {selectedContact.value}
                </p>
              </div>
            </div>

            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button>Edit Contact</Button>
            </ModalFooter>
          </div>
        )}
      </Modal>
    </Layout>
  )
}

export default Dashboard
