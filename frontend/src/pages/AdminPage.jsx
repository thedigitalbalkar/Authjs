import { useEffect, useMemo, useRef, useState } from 'react'
import api from '../api/client.js'
import AuthHeader from '../components/AuthHeader.jsx'

// Default values for Add User form.
const initialForm = {
  fullName: '',
  username: '',
  location: '',
  email: '',
  password: '',
  status: 'active',
}

export default function AdminPage() {
  // Dashboard UI state (tabs, lists, forms, modals, toasts).
  const [activeTab, setActiveTab] = useState('users')
  const [users, setUsers] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [report, setReport] = useState([])
  const [search, setSearch] = useState('')
  const [form, setForm] = useState(initialForm)
  const [editUser, setEditUser] = useState(null)
  const [loadingUsers, setLoadingUsers] = useState(false)
  const [loadingReport, setLoadingReport] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [toasts, setToasts] = useState([])
  const chartRef = useRef(null)
  const [chartReady, setChartReady] = useState(false)
  const [totalUsersCount, setTotalUsersCount] = useState(0)

  // Load Google Charts library once.
  useEffect(() => {
    const initGoogleCharts = () => {
      if (!window.google?.charts) return
      window.google.charts.load('current', { packages: ['corechart'] })
      window.google.charts.setOnLoadCallback(() => setChartReady(true))
    }

    if (window.google?.charts) {
      initGoogleCharts()
      return
    }

    const script = document.createElement('script')
    script.src = 'https://www.gstatic.com/charts/loader.js'
    script.async = true
    script.onload = initGoogleCharts
    document.body.appendChild(script)

    return () => {
      script.onload = null
    }
  }, [])

  // Draw or redraw chart whenever report data changes.
  useEffect(() => {
    if (!chartReady || !chartRef.current || activeTab !== 'reports' || report.length === 0) return

    const rows = report.map((item) => [item._id || 'Unknown', Number(item.count) || 0])
    const data = window.google.visualization.arrayToDataTable([['Location', 'Users'], ...rows,])

    const options = {
      title: '',
      pieHole: 0.35,
      legend: { position: 'right' },
      chartArea: { width: '90%', height: '80%' },
      backgroundColor: 'transparent',
    }

    const chart = new window.google.visualization.PieChart(chartRef.current)
    chart.draw(data, options)

    const onResize = () => chart.draw(data, options)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)

  }, [chartReady, report, activeTab])

  const showToast = (message, type = 'info') => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id))
    }, 3500)
  }

  // Fetch paginated users for table and pagination controls.
  const fetchUsers = async (pageNumber = 1) => {
    setLoadingUsers(true)
    try {
      const res = await api.get(`/users?page=${pageNumber}&limit=10`)
      setUsers(res.data?.data || [])
      setPage(res.data?.currentPage || pageNumber)
      setTotalPages(res.data?.totalPages || 1)
      setTotalUsersCount(res.data?.totalUsers || 0)
    } catch (err) {
      showToast(err?.response?.data?.message || 'Unable to fetch users', 'warning')
    } finally {
      setLoadingUsers(false)
    }
  }

  // Fetch grouped location counts used in report table and chart.
  const fetchReport = async () => {
    setLoadingReport(true)
    try {
      const res = await api.get('/reports/locations')
      setReport(res.data?.data || [])
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to load reports', 'warning')
    } finally {
      setLoadingReport(false)
    }
  }

  const toggleStatus = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'active' ? 'inactive' : 'active'
    try {
      await api.put(`/users/${id}`, { status: nextStatus })
      showToast('Status updated', 'success')
      fetchUsers(page)
      fetchReport()
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to update user status', 'warning')
    }
  }

  const downloadCsv = async () => {
    try {
      const res = await api.get('/reports/export', { responseType: 'blob' })
      const blob = new Blob([res.data], { type: 'text/csv;charset=utf-8' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'users_report.csv'
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
      showToast('CSV downloaded', 'success')
    } catch (err) {
      showToast(err?.response?.data?.message || 'CSV download failed', 'warning')
    }
  }

  const onCreateChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  // Create user from modal form and refresh list/report.
  const createUser = async (e) => {
    e.preventDefault()

    if (!form.fullName || !form.username || !form.location || !form.email || !form.password) {
      showToast('All fields required', 'warning')
      return
    }

    setSubmitting(true)
    try {
      await api.post('/users', {
        ...form,
        role: 'user',
      })
      setForm(initialForm)
      showToast('User created', 'success')
      fetchUsers(1)
      fetchReport()
      setAddModalOpen(false)
    } catch (err) {
      showToast(err?.response?.data?.message || 'User creation failed', 'warning')
    } finally {
      setSubmitting(false)
    }
  }

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return users

    return users.filter((u) => {
      const fullName = (u.fullName || '').toLowerCase()
      const username = (u.username || '').toLowerCase()
      const email = (u.email || '').toLowerCase()
      return fullName.includes(q) || username.includes(q) || email.includes(q)
    })
  }, [search, users])

  const [isAddModalOpen, setAddModalOpen] = useState(false)

  const openAddModal = () => {
    setForm(initialForm)
    setAddModalOpen(true)
  }

  const closeAddModal = () => {
    setAddModalOpen(false)
    setForm(initialForm)
  }

  // Open edit modal for selected user row.
  const openEditModal = (u) => {
    setEditUser({
      id: u._id,
      fullName: u.fullName,
      email: u.email,
      status: u.status,
    })
  }

  const saveEdit = async () => {
    if (!editUser?.id) return

    try {
      await api.put(`/users/${editUser.id}`, { status: editUser.status })
      showToast('User updated', 'success')
      setEditUser(null)
      fetchUsers(page)
      fetchReport()
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to update user', 'warning')
    }
  }

  // Initial data load when admin screen mounts.
  useEffect(() => {
    fetchUsers(1)
    fetchReport()
  }, [])

  return (
    <div className='admin-page'>
      <AuthHeader active='admin' />


      <div className='admin-Layout'>
        <aside className='admin-sidebar'>
          <h3 className='sidebar-title'>Dashboard</h3>
          <ul className='sidebar-menu'>
            <li className={`sidebar-item ${activeTab === 'users' ? 'active' : ''}`} data-section='users' onClick={() => setActiveTab('users')}>
              Users
            </li>
            <li className={`sidebar-item ${activeTab === 'reports' ? 'active' : ''}`} data-section='reports' onClick={() => setActiveTab('reports')}>
              Reports
            </li>
          </ul>
        </aside>

        <main className='admin-container'>
          <section className='admin-users'>
            <div id='usersTab' className={`tab-content ${activeTab === 'users' ? 'active' : ''}`}>
              <div className='actions2'>
                <div className='search-wrapper'>
                  <i className='fa-solid fa-magnifying-glass'></i>
                  <input
                    type='text'
                    id='userSearch'
                    placeholder='Search users...'
                    className='user-search'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className='admin-actions'>
                  <button id='addUserBtn' className='btn primary' onClick={openAddModal}>
                    + Add New User
                  </button>
                </div>
              </div>

              <div className='users-table'>
                <div className='table-head'>
                  <span>Name</span>
                  <span>Username</span>
                  <span>Location</span>
                  <span>Email</span>
                  <span>Status</span>
                  <span>Actions</span>
                </div>

                <div id='adminUsersTable' className='table-body'>
                  {loadingUsers ? (
                    <div className='table-row'><span>Loading users...</span></div>
                  ) : filteredUsers.length === 0 ? (
                    <div className='table-row'><span>No users found</span></div>
                  ) : (
                    filteredUsers.map((u) => (
                      <div key={u._id} className='table-row' onClick={() => openEditModal(u)}>
                        <span>{u.fullName}</span>
                        <span>{u.username}</span>
                        <span>{u.location || 'Unknown'}</span>
                        <span>{u.email}</span>
                        <span className={`status ${u.status}`}>{u.status}</span>
                        <span className='actions' onClick={(e) => e.stopPropagation()}>
                          <button type='button' className='toggle' onClick={() => toggleStatus(u._id, u.status)}>
                            {u.status === 'active' ? 'Deactivate' : 'Activate'}
                          </button>
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div id='usersPagination' className='pagination'>
                <button disabled={page <= 1} onClick={() => fetchUsers(page - 1)}>Prev</button>
                <span className='page-info'>Page {page} of {totalPages}</span>
                <button disabled={page >= totalPages} onClick={() => fetchUsers(page + 1)}>Next</button>
              </div>
            </div>

            <div id='reportsTab' className={`tab-content ${activeTab === 'reports' ? 'active' : ''}`}>
              <div className='reports-summary'>
                <div className='card'>
                  <h3>Total Users</h3>
                  <p id='totalUsers'>{totalUsersCount}</p>
                </div>
                <div className='card'>
                  <h3>Total States</h3>
                  <p id='totalStates'>{report.length}</p>
                </div>
              </div>

              <button id='downloadCSV' onClick={downloadCsv}>Download CSV</button>

              <div className='reports-grid'>
                <div id='locationReport'>
                  <div className='report-head'>
                    <span>State</span>
                    <span>Users</span>
                  </div>
                  {loadingReport ? (
                    <div className='report-row'><span>Loading report...</span><span>-</span></div>
                  ) : report.length === 0 ? (
                    <div className='report-row'><span>No report data available</span><span>-</span></div>
                  ) : (
                    report.map((item, idx) => (
                      <div key={idx} className='report-row'>
                        <span>{item._id || 'Unknown'}</span>
                        <span>{item.count}</span>
                      </div>
                    ))
                  )}
                </div>

                <div className='chart-card'>
                  <h3>Users by Location</h3>
                  <div id='locationChart'>
                    {loadingReport ? (
                      'Loading chart...'
                    ) : report.length === 0 ? (
                      'No chart data available'
                    ) : (
                      <div ref={chartRef} style={{ width: '100%', height: '360px' }} />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className='dashboard-footer'>
        <p>&copy; 2026 Gandhi Legacy - Admin Panel</p>
      </footer>

      <div id='editUserModal' className={`modal ${editUser ? '' : 'hidden'}`}>
        <div className='modal-content'>
          <h3>Edit User</h3>

          <input type='hidden' id='editUserIndex' value={editUser?.id || ''} readOnly />

          <label>Full Name</label>
          <input type='text' id='editFullName' value={editUser?.fullName || ''} readOnly />

          <label>Email</label>
          <input type='email' id='editEmail' value={editUser?.email || ''} readOnly />

          <label>Status</label>
          <select id='editStatus' value={editUser?.status || 'active'} onChange={(e) => setEditUser((prev) => ({ ...prev, status: e.target.value }))}>
            <option value='active'>Active</option>
            <option value='inactive'>Inactive</option>
          </select>

          <div className='modal-actions'>
            <button id='saveUserBtn' className='save' onClick={saveEdit}>Save</button>
            <button id='closeModalBtn' className='danger' onClick={() => setEditUser(null)}>Cancel</button>
          </div>
        </div>
      </div>

      <div id='addUserModal' className={`modal ${isAddModalOpen ? '' : 'hidden'}`}>
        <form className='modal-box' onSubmit={createUser} autoComplete='off'>
          <h3>Add New User</h3>

          <label htmlFor='newFullName'>Name</label>
          <input id='newFullName' name='fullName' placeholder='Full Name*' value={form.fullName} onChange={onCreateChange} disabled={submitting} />

          <label htmlFor='newUsername'>Username</label>
          <input id='newUsername' name='create_user_name' placeholder='Username*' value={form.username} onChange={onCreateChange} disabled={submitting} />

          <label htmlFor='newEmail'>Email</label>
          <input id='newEmail' name='create_user_email' autoComplete='off' placeholder='Email*' value={form.email} onChange={onCreateChange} disabled={submitting} />

          <div className='form-group'>
            <label htmlFor='newLocation'>State</label>
            <select id='newLocation' name='location' required value={form.location} onChange={onCreateChange} disabled={submitting}>
              <option value=''>Select your state</option>
              <option value='Punjab'>Punjab</option>
              <option value='Haryana'>Haryana</option>
              <option value='Delhi'>Delhi</option>
              <option value='Rajasthan'>Rajasthan</option>
              <option value='Gujarat'>Gujarat</option>
              <option value='Maharashtra'>Maharashtra</option>
              <option value='Uttar Pradesh'>Uttar Pradesh</option>
              <option value='Bihar'>Bihar</option>
              <option value='Himachal Pradesh'>Himachal Pradesh</option>
            </select>
          </div>

          <small id='newEmailError' className='input-msg' style={{ display: 'none', color: '#e53935', textAlign: 'center' }}>
            Email is incorrect!
          </small>

          <label htmlFor='newPassword'>Password</label>
          <input id='newPassword' name='create_user_pass' autoComplete='new_password' type='password' placeholder='Password*' value={form.password} onChange={onCreateChange} disabled={submitting} />

          <label htmlFor='newStatus'>Status</label>
          <select id='newStatus' name='status' value={form.status} onChange={onCreateChange} disabled={submitting}>
            <option value='active'>Active</option>
            <option value='inactive'>Inactive</option>
          </select>

          <div className='modal-actions'>
            <button id='closeAddUserModal' type='button' onClick={closeAddModal} disabled={submitting}>Cancel</button>
            <button id='createUserBtn' type='submit' disabled={submitting}>{submitting ? 'Creating...' : 'Create'}</button>
          </div>
        </form>
      </div>

      <div id='toastContainer' className='toast-container'>
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast ${toast.type}`}>{toast.message}</div>
        ))}
      </div>    </div>
  )
}

