'use client';

import { useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  SortingState,
  ColumnDef,
} from '@tanstack/react-table';
import { Attorney } from '@/lib/types';
import { getAttorneys } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getScoreColor, getStatusColor, formatDate } from '@/lib/utils';
import { 
  Search, 
  Filter, 
  Download, 
  Settings as SettingsIcon, 
  Eye, 
  Mail, 
  Star, 
  ChevronUp, 
  ChevronDown,
  ChevronsUpDown,
  X
} from 'lucide-react';

export default function AttorneyDatabase() {
  const [attorneys] = useState<Attorney[]>(getAttorneys());
  const [sorting, setSorting] = useState<SortingState>([{ id: 'score', desc: true }]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedAttorney, setSelectedAttorney] = useState<Attorney | null>(null);

  // Define columns
  const columns = useMemo<ColumnDef<Attorney>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'Name',
        cell: ({ row }) => (
          <button
            onClick={() => setSelectedAttorney(row.original)}
            className="font-semibold text-gray-900 hover:text-blue-600 text-left"
          >
            {row.original.name}
          </button>
        ),
      },
      {
        accessorKey: 'lawFirm',
        header: 'Law Firm',
        cell: ({ row }) => (
          <span className="text-gray-600 text-sm truncate block max-w-xs">
            {row.original.lawFirm}
          </span>
        ),
      },
      {
        accessorKey: 'practiceAreas',
        header: 'Practice Areas',
        cell: ({ row }) => (
          <div className="flex flex-wrap gap-1">
            {row.original.practiceAreas.slice(0, 2).map((area) => (
              <Badge key={area} variant="secondary" className="text-xs">
                {area}
              </Badge>
            ))}
            {row.original.practiceAreas.length > 2 && (
              <Badge variant="secondary" className="text-xs">
                +{row.original.practiceAreas.length - 2}
              </Badge>
            )}
          </div>
        ),
        enableSorting: false,
      },
      {
        accessorKey: 'county',
        header: 'County',
        cell: ({ row }) => (
          <Badge variant="outline" className="text-xs">
            {row.original.county}
          </Badge>
        ),
      },
      {
        accessorKey: 'score',
        header: 'Score',
        cell: ({ row }) => (
          <Badge className={`${getScoreColor(row.original.score)} font-bold text-base px-3 py-1`}>
            {row.original.score}
          </Badge>
        ),
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => (
          <Badge className={getStatusColor(row.original.status)}>
            {row.original.status}
          </Badge>
        ),
      },
      {
        accessorKey: 'lastContact',
        header: 'Last Contact',
        cell: ({ row }) => (
          <span className="text-sm text-gray-600">
            {formatDate(row.original.lastContact)}
          </span>
        ),
      },
      {
        id: 'signals',
        header: 'Signals',
        cell: ({ row }) => (
          <div className="flex gap-2 text-xs text-gray-600">
            <span title="Court Appearances">⚖️ {row.original.courtAppearances}</span>
            <span title="Caseload">📊 {row.original.estimatedCaseload}</span>
            {row.original.communityConnections && <span title="Community Connections">🤝</span>}
          </div>
        ),
        enableSorting: false,
      },
      {
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => (
          <div className="flex gap-1">
            <Button
              size="sm"
              variant="ghost"
              className="h-8 w-8 p-0"
              onClick={() => setSelectedAttorney(row.original)}
              title="View Details"
            >
              <Eye className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-8 w-8 p-0"
              title="Generate Email"
            >
              <Mail className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-8 w-8 p-0"
              title="Add to Favorites"
            >
              <Star className={`h-4 w-4 ${row.original.isFavorite ? 'fill-yellow-400 text-yellow-400' : ''}`} />
            </Button>
          </div>
        ),
        enableSorting: false,
      },
    ],
    []
  );

  // Filter data based on status
  const filteredData = useMemo(() => {
    if (statusFilter === 'All') return attorneys;
    return attorneys.filter(a => a.status === statusFilter);
  }, [attorneys, statusFilter]);

  // Create table instance
  const table = useReactTable({
    data: filteredData,
    columns,
    state: {
      sorting,
      globalFilter,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 20,
      },
    },
  });

  // Count by status
  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { All: attorneys.length };
    attorneys.forEach(a => {
      counts[a.status] = (counts[a.status] || 0) + 1;
    });
    return counts;
  }, [attorneys]);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl xl:mr-72">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Attorney Database</h1>
        <p className="text-gray-500 mt-1">Manage and search through your attorney prospects</p>
      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search attorneys..."
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
            <Button variant="outline" className="gap-2">
              <SettingsIcon className="h-4 w-4" />
              Columns
            </Button>
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex gap-2 mt-4 flex-wrap">
          {['All', 'New Prospect', 'Contacted', 'Responded', 'Referral Partner'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                statusFilter === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status} ({statusCounts[status] || 0})
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider"
                    >
                      {header.isPlaceholder ? null : (
                        <div
                          className={`flex items-center gap-2 ${
                            header.column.getCanSort() ? 'cursor-pointer select-none' : ''
                          }`}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {header.column.getCanSort() && (
                            <span className="text-gray-400">
                              {header.column.getIsSorted() === 'asc' ? (
                                <ChevronUp className="h-4 w-4" />
                              ) : header.column.getIsSorted() === 'desc' ? (
                                <ChevronDown className="h-4 w-4" />
                              ) : (
                                <ChevronsUpDown className="h-4 w-4" />
                              )}
                            </span>
                          )}
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-gray-200">
              {table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-4 text-sm">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700">
              Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{' '}
              {Math.min(
                (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
                table.getFilteredRowModel().rows.length
              )}{' '}
              of {table.getFilteredRowModel().rows.length}
            </span>
            <select
              value={table.getState().pagination.pageSize}
              onChange={(e) => table.setPageSize(Number(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 text-sm"
            >
              {[20, 50, 100].map((pageSize) => (
                <option key={pageSize} value={pageSize}>
                  {pageSize} per page
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
            </Button>
          </div>
        </div>
      </div>

      {/* Details Panel */}
      {selectedAttorney && (
        <div className="fixed inset-y-0 right-0 w-full md:w-2/5 bg-white shadow-2xl z-50 overflow-y-auto">
          <div className="p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900">{selectedAttorney.name}</h2>
                <p className="text-gray-600 mt-1">{selectedAttorney.lawFirm}</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge className={`${getScoreColor(selectedAttorney.score)} text-lg px-3 py-1`}>
                  {selectedAttorney.score}
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedAttorney(null)}
                  className="h-8 w-8 p-0"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Contact Info */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Contact Information</h3>
              <div className="space-y-2 text-sm">
                <div><span className="text-gray-500">Email:</span> <span className="text-gray-900">{selectedAttorney.email}</span></div>
                <div><span className="text-gray-500">Phone:</span> <span className="text-gray-900">{selectedAttorney.phone}</span></div>
                <div><span className="text-gray-500">County:</span> <Badge variant="outline">{selectedAttorney.county}</Badge></div>
              </div>
            </div>

            {/* Practice Areas */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Practice Areas</h3>
              <div className="flex flex-wrap gap-2">
                {selectedAttorney.practiceAreas.map((area) => (
                  <Badge key={area} variant="secondary">
                    {area}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Signals */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Attorney Signals</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Court Appearances</span>
                  <span className="font-semibold text-gray-900">{selectedAttorney.courtAppearances}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Estimated Caseload</span>
                  <Badge variant="secondary">{selectedAttorney.estimatedCaseload}</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Community Connections</span>
                  <span className="font-semibold text-gray-900">
                    {selectedAttorney.communityConnections ? 'Yes' : 'No'}
                  </span>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Status</h3>
              <Badge className={getStatusColor(selectedAttorney.status)}>
                {selectedAttorney.status}
              </Badge>
              <p className="text-sm text-gray-600 mt-2">
                Last Contact: {formatDate(selectedAttorney.lastContact)}
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button className="w-full gap-2">
                <Mail className="h-4 w-4" />
                Generate Personalized Email
              </Button>
              <Button variant="outline" className="w-full gap-2">
                <Star className="h-4 w-4" />
                {selectedAttorney.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
              </Button>
              <Button variant="outline" className="w-full">
                Mark as Referral Partner
              </Button>
              <Button variant="destructive" className="w-full">
                Mark Not Interested
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
