import { http, type Query, setCsrfToken } from './client'
import type {
  AdminUser,
  BinnedDocument,
  Assignment,
  DashboardData,
  Employee,
  EmployeeWritePayload,
  EnquiryPayload,
  ImportBatch,
  ImportConfirmResult,
  LeadDetail,
  LeadDocument,
  LeadFilters,
  LeadListItem,
  LeadWritePayload,
  Remark,
  ServiceCategory,
  ServiceGroup,
} from './types'

const q = (f: object) => f as Query

export const publicApi = {
  services: (group?: ServiceGroup) => http.get<ServiceCategory[]>('/api/services/', { group }),
  submitEnquiry: (payload: EnquiryPayload) =>
    http.postWithMessage<{ reference: string }>('/api/public/enquiries/', payload),
}

export const authApi = {
  login: async (username: string, password: string): Promise<AdminUser> => {
    // Login rotates the CSRF token and returns the new one; keep it for the next POST.
    const { csrf_token, ...user } = await http.post<AdminUser & { csrf_token?: string }>('/api/auth/login/', { username, password })
    setCsrfToken(csrf_token)
    return user
  },
  logout: () => http.post<null>('/api/auth/logout/'),
  me: () => http.get<AdminUser>('/api/auth/me/'),
}

export const adminApi = {
  dashboard: (filters: Query) => http.get<DashboardData>('/api/admin/dashboard/', filters),

  leads: (filters: LeadFilters) => http.page<LeadListItem>('/api/admin/leads/', q(filters)),
  lead: (id: number) => http.get<LeadDetail>(`/api/admin/leads/${id}/`),
  createLead: (payload: LeadWritePayload) => http.post<LeadDetail>('/api/admin/leads/', payload),
  updateLead: (id: number, payload: Partial<LeadWritePayload>) =>
    http.patch<LeadDetail>(`/api/admin/leads/${id}/`, payload),
  deleteLead: (id: number) => http.del(`/api/admin/leads/${id}/`),
  exportLeads: (filters: LeadFilters) =>
    http.download('/api/admin/leads/export/', q({ ...filters, page: undefined, page_size: undefined }), 'bfs-leads.csv'),

  remarks: (id: number, page = 1, page_size = 20) => http.page<Remark>(`/api/admin/leads/${id}/remarks/`, { page, page_size }),
  addRemark: (id: number, text: string) => http.post<Remark>(`/api/admin/leads/${id}/remarks/`, { text }),

  assign: (id: number, employee_id: number | null, note?: string) =>
    http.post<LeadDetail>(`/api/admin/leads/${id}/assign/`, { employee_id, note }),
  // Paginated, newest first. One page of 100 covers any real history.
  assignments: (id: number) => http.page<Assignment>(`/api/admin/leads/${id}/assignments/`, { page_size: 100 }),

  // Paginated (default 20, max 100), sorted by name.
  employees: (query: Query = {}) => http.page<Employee>('/api/admin/employees/', { page_size: 100, ...query }),
  employee: (id: number) => http.get<Employee>(`/api/admin/employees/${id}/`),
  createEmployee: (payload: EmployeeWritePayload) => http.post<Employee>('/api/admin/employees/', payload),
  updateEmployee: (id: number, payload: Partial<EmployeeWritePayload>) =>
    http.patch<Employee>(`/api/admin/employees/${id}/`, payload),

  importTemplate: (format: 'csv' | 'xlsx') =>
    http.download('/api/admin/leads/import/template/', { format }, `bfs-lead-import-template.${format}`),
  importUpload: (file: File) => {
    const fd = new FormData()
    fd.append('file', file)
    return http.upload<ImportBatch>('/api/admin/leads/import/', fd)
  },
  importBatch: (batchId: string, query: Query = {}) =>
    http.get<ImportBatch>(`/api/admin/leads/import/${batchId}/`, query),
  importConfirm: (batchId: string) => http.post<ImportConfirmResult>(`/api/admin/leads/import/${batchId}/confirm/`),
  importCancel: (batchId: string) => http.post<ImportBatch>(`/api/admin/leads/import/${batchId}/cancel/`),
  importReport: (batchId: string) =>
    http.download(`/api/admin/leads/import/${batchId}/report/`, undefined, `bfs-import-report-${batchId.slice(0, 8)}.csv`),

  // Paginated, newest first; one page of 100 covers a lead's documents.
  documents: (leadId: number) => http.page<LeadDocument>(`/api/admin/leads/${leadId}/documents/`, { page_size: 100 }).then((r) => r.data),
  uploadDocument: (leadId: number, file: File, category: string) => {
    const fd = new FormData()
    fd.append('file', file)
    fd.append('category', category)
    return http.upload<LeadDocument>(`/api/admin/leads/${leadId}/documents/`, fd)
  },
  downloadDocument: (doc: LeadDocument) =>
    http.download(`/api/admin/documents/${doc.id}/download/`, undefined, doc.original_filename),
  viewDocument: (docId: string) => http.objectUrl(`/api/admin/documents/${docId}/download/`, { inline: 1 }),
  /** Moves a document to the bin (restorable). */
  deleteDocument: (docId: string) => http.del(`/api/admin/documents/${docId}/`),
  documentBin: (page = 1) => http.page<BinnedDocument>('/api/admin/documents/bin/', { page }),
  restoreDocument: (docId: string) => http.post<LeadDocument>(`/api/admin/documents/${docId}/restore/`),
  purgeDocument: (docId: string) => http.del(`/api/admin/documents/${docId}/purge/`),
}
