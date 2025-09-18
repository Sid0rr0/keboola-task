import {
  Pagination as SPagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from '@/components/ui/pagination'
import { Link } from '@tanstack/react-router'

type PaginationProps = {
  totalPages: number
  currentPage: number
}

export function Pagination({ totalPages, currentPage }: PaginationProps) {
  return (
    <SPagination>
      <PaginationContent>

        <PaginationItem className="mr-2">
          <Link to="." search={prev => ({ ...prev, page: prev.page! - 1 })} disabled={currentPage === 1}>
            {'< '}
            Previous
          </Link>
        </PaginationItem>

        <PaginationItem className="mr-2">
          <Link to="." search={prev => ({ ...prev, page: 1 })}>
            1
          </Link>
        </PaginationItem>

        {currentPage > 3 && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}

        {currentPage > 1 && currentPage < totalPages && (
          <PaginationItem>
            {currentPage}
          </PaginationItem>
        )}

        {currentPage < totalPages - 1 && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}

        <PaginationItem className="mr-2">
          <Link to="." search={prev => ({ ...prev, page: totalPages })}>
            {totalPages}
          </Link>
        </PaginationItem>

        <PaginationItem>
          <Link to="." search={prev => ({ ...prev, page: prev.page! + 1 })} disabled={currentPage === totalPages}>
            Next
            {' >'}
          </Link>
        </PaginationItem>
      </PaginationContent>
    </SPagination>
  )
}
