import { useState } from 'react'
import { PlusIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import Layout from '../components/layout/Layout'
import { Card, Button, Table, TablePagination, Modal, ModalFooter, Badge } from '../components/common'
import { ContactForm } from '../components/forms'

const mockContacts = [
  { id: 1, name: 'John Smith', email: 'john@acme.com', phone: '+1 555-123-4567', company: 'Acme Inc', status: 'Active', createdAt: '2024-01-15' },
  { id: 2, name: 'Sarah Johnson', email: 'sarah@techcorp.io', phone: '+1 555-234-5678', company: 'TechCorp', status: 'Lead', createdAt: '2024-01-14' },
  { id: 3, name: 'Michael Brown', email: 'michael@startup.co', phone: '+1 555-345-6789', company: 'Startup Co', status: 'Active', createdAt: '2024-01-13' },
  { id: 4, name: 'Emily Davis', email: 'emily@bigco.com', phone: '+1 555-456-7890', company: 'BigCo', status: 'Inactive', createdAt: '2024-01-12' },
  { id: 5, name: 'David Wilson', email: 'david@enterprise.io', phone: '+1 555-567-8901', company: 'Enterprise', status: 'Lead', createdAt: '2024-01-11' },
  { id: 6, name: 'Lisa Anderson', email: 'lisa@global.com', phone: '+1 555-678-9012', company: 'Global Inc', status: 'Active', createdAt: '2024-01-10' },
]

const Contacts = () => {
  const [contacts] = useState(mockContacts)
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedContact, setSelectedContact] = useState(null)

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.company.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'phone', label: 'Phone' },
    { key: 'company', label: 'Company', sortable: true },
    {
      key: 'status',
      label: 'Status',
      render: (value) => {
        const variants = {
          Active: 'success',
          Lead: 'info',
          Inactive: 'default',
        }
        return <Badge variant={variants[value]} dot>{value}</Badge>
      },
    },
  ]

  const handleRowClick = (contact) => {
    setSelectedContact(contact)
    setIsModalOpen(true)
  }

  const handleAddContact = () => {
    setSelectedContact(null)
    setIsModalOpen(true)
  }

  return (
    <Layout>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50">
            Contacts
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Manage your contacts and leads
          </p>
        </div>
        <Button icon={PlusIcon} onClick={handleAddContact}>
          Add Contact
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search contacts..."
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
        </div>
      </Card>

      {/* Contacts Table */}
      <Card padding={false}>
        <Table
          columns={columns}
          data={filteredContacts}
          onRowClick={handleRowClick}
        />
        <TablePagination
          currentPage={currentPage}
          totalPages={3}
          onPageChange={setCurrentPage}
          totalItems={filteredContacts.length}
          itemsPerPage={10}
        />
      </Card>

      {/* Contact Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedContact ? 'Edit Contact' : 'Add New Contact'}
        size="lg"
      >
        <ContactForm
          initialValues={selectedContact || {}}
          onSubmit={(values) => {
            console.log('Contact saved:', values)
            setIsModalOpen(false)
          }}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </Layout>
  )
}

export default Contacts
