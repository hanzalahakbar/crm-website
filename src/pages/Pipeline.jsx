import { useState } from 'react'
import { PlusIcon } from '@heroicons/react/24/outline'
import Layout from '../components/layout/Layout'
import { Card, Button, Modal } from '../components/common'
import KanbanBoard from '../components/kanban/KanbanBoard'
import { DealForm } from '../components/forms'

const initialColumns = [
  {
    id: 'lead',
    title: 'Lead',
    cards: [
      { id: 'card-1', title: 'Website Redesign', description: 'Complete website overhaul', value: 15000, priority: 'high', assignee: 'John' },
      { id: 'card-2', title: 'Mobile App MVP', description: 'Initial mobile app development', value: 25000, priority: 'medium', assignee: 'Sarah' },
    ],
  },
  {
    id: 'qualified',
    title: 'Qualified',
    cards: [
      { id: 'card-3', title: 'E-commerce Platform', description: 'Full e-commerce solution', value: 45000, priority: 'high', assignee: 'Mike' },
    ],
  },
  {
    id: 'proposal',
    title: 'Proposal',
    cards: [
      { id: 'card-4', title: 'CRM Integration', description: 'Integrate CRM with systems', value: 12000, priority: 'low', assignee: 'Emily' },
      { id: 'card-5', title: 'Data Migration', description: 'Migrate legacy data', value: 8000, priority: 'medium', assignee: 'John' },
    ],
  },
  {
    id: 'negotiation',
    title: 'Negotiation',
    cards: [
      { id: 'card-6', title: 'API Development', description: 'Custom API development', value: 32000, priority: 'high', assignee: 'Sarah' },
    ],
  },
  {
    id: 'won',
    title: 'Won',
    cards: [
      { id: 'card-7', title: 'Cloud Setup', description: 'AWS infrastructure setup', value: 18000, priority: 'medium', assignee: 'Mike' },
    ],
  },
]

const Pipeline = () => {
  const [columns, setColumns] = useState(initialColumns)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCard, setSelectedCard] = useState(null)

  const handleDragEnd = (result) => {
    if (!result.destination) return

    const { source, destination } = result

    if (source.droppableId === destination.droppableId) {
      const column = columns.find((col) => col.id === source.droppableId)
      const newCards = Array.from(column.cards)
      const [removed] = newCards.splice(source.index, 1)
      newCards.splice(destination.index, 0, removed)

      setColumns(
        columns.map((col) =>
          col.id === source.droppableId ? { ...col, cards: newCards } : col
        )
      )
    } else {
      const sourceColumn = columns.find((col) => col.id === source.droppableId)
      const destColumn = columns.find((col) => col.id === destination.droppableId)
      const sourceCards = Array.from(sourceColumn.cards)
      const destCards = Array.from(destColumn.cards)
      const [removed] = sourceCards.splice(source.index, 1)
      destCards.splice(destination.index, 0, removed)

      setColumns(
        columns.map((col) => {
          if (col.id === source.droppableId) return { ...col, cards: sourceCards }
          if (col.id === destination.droppableId) return { ...col, cards: destCards }
          return col
        })
      )
    }
  }

  const handleCardClick = (card) => {
    setSelectedCard(card)
    setIsModalOpen(true)
  }

  const handleAddCard = (columnId) => {
    setSelectedCard({ columnId })
    setIsModalOpen(true)
  }

  const totalValue = columns.reduce(
    (sum, col) => sum + col.cards.reduce((colSum, card) => colSum + card.value, 0),
    0
  )

  const wonValue = columns
    .find(col => col.id === 'won')
    ?.cards.reduce((sum, card) => sum + card.value, 0) || 0

  return (
    <Layout>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50">
            Pipeline
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Drag and drop deals between stages
          </p>
        </div>
        <Button icon={PlusIcon} onClick={() => handleAddCard('lead')}>
          Add Deal
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <Card>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">Total Pipeline</p>
          <p className="text-xl font-bold text-neutral-900 dark:text-neutral-50 mt-1">
            ${totalValue.toLocaleString()}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">Won Value</p>
          <p className="text-xl font-bold text-green-600 dark:text-green-400 mt-1">
            ${wonValue.toLocaleString()}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">Total Deals</p>
          <p className="text-xl font-bold text-neutral-900 dark:text-neutral-50 mt-1">
            {columns.reduce((sum, col) => sum + col.cards.length, 0)}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">Win Rate</p>
          <p className="text-xl font-bold text-primary-600 dark:text-primary-400 mt-1">
            {Math.round((columns.find(c => c.id === 'won')?.cards.length || 0) /
              columns.reduce((sum, col) => sum + col.cards.length, 0) * 100)}%
          </p>
        </Card>
      </div>

      {/* Kanban Board */}
      <div className="overflow-x-auto pb-4">
        <KanbanBoard
          columns={columns}
          onDragEnd={handleDragEnd}
          onCardClick={handleCardClick}
          onAddCard={handleAddCard}
        />
      </div>

      {/* Deal Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedCard?.id ? 'Edit Deal' : 'Add New Deal'}
        size="lg"
      >
        <DealForm
          initialValues={selectedCard?.id ? {
            title: selectedCard.title,
            value: selectedCard.value,
            priority: selectedCard.priority,
            description: selectedCard.description,
          } : {}}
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

export default Pipeline
