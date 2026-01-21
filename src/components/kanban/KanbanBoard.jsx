import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
import { PlusIcon, EllipsisHorizontalIcon } from '@heroicons/react/24/outline'

const KanbanBoard = ({ columns, onDragEnd, onAddCard, onCardClick }) => {
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((column, columnIndex) => (
          <KanbanColumn
            key={column.id}
            column={column}
            index={columnIndex}
            onAddCard={onAddCard}
            onCardClick={onCardClick}
          />
        ))}
      </div>
    </DragDropContext>
  )
}

const KanbanColumn = ({ column, index, onAddCard, onCardClick }) => {
  const columnColors = {
    lead: 'bg-blue-500',
    qualified: 'bg-yellow-500',
    proposal: 'bg-purple-500',
    negotiation: 'bg-orange-500',
    won: 'bg-green-500',
    lost: 'bg-red-500',
  }

  return (
    <div className="flex-shrink-0 w-72">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${columnColors[column.id] || 'bg-neutral-400'}`} />
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            {column.title}
          </h3>
          <span className="px-2 py-0.5 text-xs font-medium bg-neutral-200 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-400 rounded-full">
            {column.cards.length}
          </span>
        </div>
        <button className="p-1 rounded hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors">
          <EllipsisHorizontalIcon className="w-5 h-5 text-neutral-500" />
        </button>
      </div>

      {/* Cards Container */}
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`
              min-h-[200px] p-2 rounded-lg space-y-2
              transition-colors duration-150
              ${snapshot.isDraggingOver
                ? 'bg-primary-50 dark:bg-primary-900/20'
                : 'bg-neutral-100 dark:bg-neutral-800/50'
              }
            `}
          >
            {column.cards.map((card, cardIndex) => (
              <KanbanCard
                key={card.id}
                card={card}
                index={cardIndex}
                onClick={() => onCardClick?.(card)}
              />
            ))}
            {provided.placeholder}

            {/* Add Card Button */}
            <button
              onClick={() => onAddCard?.(column.id)}
              className="
                w-full py-2 px-3 rounded-lg
                border-2 border-dashed border-neutral-300 dark:border-neutral-600
                text-sm text-neutral-500 dark:text-neutral-400
                hover:border-primary-500 hover:text-primary-500
                transition-colors duration-150
                flex items-center justify-center gap-2
              "
            >
              <PlusIcon className="w-4 h-4" />
              Add card
            </button>
          </div>
        )}
      </Droppable>
    </div>
  )
}

const KanbanCard = ({ card, index, onClick }) => {
  const priorityColors = {
    high: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    low: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  }

  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={onClick}
          className={`
            p-3 rounded-lg
            bg-white dark:bg-neutral-800
            border border-neutral-200 dark:border-neutral-700
            shadow-sm hover:shadow-md
            cursor-pointer
            transition-all duration-150
            ${snapshot.isDragging ? 'shadow-lg rotate-2' : ''}
          `}
        >
          {/* Priority Badge */}
          {card.priority && (
            <span className={`
              inline-block px-2 py-0.5 mb-2 text-xs font-medium rounded
              ${priorityColors[card.priority]}
            `}>
              {card.priority}
            </span>
          )}

          {/* Title */}
          <h4 className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
            {card.title}
          </h4>

          {/* Description */}
          {card.description && (
            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2">
              {card.description}
            </p>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between mt-3 pt-2 border-t border-neutral-100 dark:border-neutral-700">
            {/* Value */}
            {card.value && (
              <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                ${card.value.toLocaleString()}
              </span>
            )}

            {/* Assignee */}
            {card.assignee && (
              <div className="flex items-center gap-1">
                <div className="w-6 h-6 rounded-full bg-neutral-300 dark:bg-neutral-600 flex items-center justify-center text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  {card.assignee.charAt(0).toUpperCase()}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </Draggable>
  )
}

// Skeleton loader for Kanban
export const KanbanSkeleton = () => (
  <div className="flex gap-4 overflow-x-auto pb-4">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="flex-shrink-0 w-72">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-600 animate-pulse" />
          <div className="h-4 w-20 bg-neutral-200 dark:bg-neutral-700 rounded animate-pulse" />
        </div>
        <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800/50 space-y-2">
          {[...Array(3)].map((_, j) => (
            <div
              key={j}
              className="p-3 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700"
            >
              <div className="animate-pulse space-y-2">
                <div className="h-3 w-16 bg-neutral-200 dark:bg-neutral-700 rounded" />
                <div className="h-4 w-full bg-neutral-200 dark:bg-neutral-700 rounded" />
                <div className="h-3 w-2/3 bg-neutral-200 dark:bg-neutral-700 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
)

export default KanbanBoard
