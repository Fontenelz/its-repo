'use client'

import * as React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface Column<T> {
  id: string
  header: string | React.ReactNode
  accessor?: keyof T | ((row: T) => React.ReactNode)
  cell?: (row: T) => React.ReactNode
  className?: string
  headerClassName?: string
  width?: string
}

export interface Action<T> {
  label?: string
  icon?: React.ReactNode
  onClick: (row: T) => void | Promise<void>
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  className?: string
  confirmMessage?: string
  disabled?: (row: T) => boolean
}

export interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  actions?: Action<T>[]
  actionsColumnHeader?: string
  emptyMessage?: string
  loading?: boolean
  loadingMessage?: string
  onRowClick?: (row: T) => void
  rowClassName?: (row: T) => string
  keyExtractor?: (row: T) => string | number
  className?: string
  headerClassName?: string
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  actions = [],
  actionsColumnHeader = 'Ação',
  emptyMessage = 'Nenhum registro encontrado.',
  loading = false,
  loadingMessage = 'Carregando...',
  onRowClick,
  rowClassName,
  keyExtractor,
  className,
  headerClassName,
}: DataTableProps<T>) {
  const handleAction = async (action: Action<T>, row: T) => {
    if (action.confirmMessage) {
      if (!confirm(action.confirmMessage)) {
        return
      }
    }

    if (action.disabled && action.disabled(row)) {
      return
    }

    await action.onClick(row)
  }

  const getRowKey = (row: T, index: number): string | number => {
    if (keyExtractor) {
      return keyExtractor(row)
    }
    // Tentar usar 'id' por padrão
    if ('id' in row && typeof row.id === 'string' || typeof row.id === 'number') {
      return row.id
    }
    return index
  }

  const renderCell = (column: Column<T>, row: T) => {
    if (column.cell) {
      return column.cell(row)
    }

    if (column.accessor) {
      if (typeof column.accessor === 'function') {
        return column.accessor(row)
      }
      return row[column.accessor] as React.ReactNode
    }

    return null
  }

  return (
    <div className={cn('rounded-lg border border-gray-200 bg-white overflow-hidden', className)}>
      <Table>
        <TableHeader className={headerClassName}>
          <TableRow>
            {columns.map((column) => (
              <TableHead
                key={column.id}
                className={cn(column.headerClassName, column.className)}
                style={column.width ? { width: column.width } : undefined}
              >
                {column.header}
              </TableHead>
            ))}
            {actions.length > 0 && (
              <TableHead className="text-right">{actionsColumnHeader}</TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell
                colSpan={columns.length + (actions.length > 0 ? 1 : 0)}
                className="text-center py-8 text-gray-500"
              >
                {loadingMessage}
              </TableCell>
            </TableRow>
          ) : data.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={columns.length + (actions.length > 0 ? 1 : 0)}
                className="text-center py-8 text-gray-500"
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            data.map((row, index) => (
              <TableRow
                key={getRowKey(row, index)}
                className={cn(
                  onRowClick && 'cursor-pointer',
                  rowClassName && rowClassName(row),
                  index % 2 === 1 && 'bg-gray-50/50'
                )}
                onClick={() => onRowClick?.(row)}
              >
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    className={column.className}
                  >
                    {renderCell(column, row)}
                  </TableCell>
                ))}
                {actions.length > 0 && (
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      {actions.map((action, actionIndex) => {
                        const isDisabled = action.disabled && action.disabled(row)
                        return (
                          <Button
                            key={actionIndex}
                            variant={action.variant || 'outline'}
                            size="sm"
                            className={cn(action.className)}
                            onClick={(e) => {
                              e.stopPropagation()
                              handleAction(action, row)
                            }}
                            disabled={isDisabled}
                          >
                            {action.icon}
                            {action.label && <span className={action.icon ? 'ml-2' : ''}>{action.label}</span>}
                          </Button>
                        )
                      })}
                    </div>
                  </TableCell>
                )}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}

