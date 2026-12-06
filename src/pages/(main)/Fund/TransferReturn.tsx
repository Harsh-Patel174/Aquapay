
import React, { useMemo, useState } from 'react';

interface User {
    id: number;
    name: string;
    initials: string;
    mobile: string;
    uid: string;
    role: string;
    parentName: string;
    parentId: string;
    parentRole: string;
    avatarColor: string;
    roleColor: string;
}

const UserDetailsDirectory = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [rowsPerPage, setRowsPerPage] = useState(25);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [modalType, setModalType] = useState<'view' | 'edit' | null>(null);

    const [users, setUsers] = useState<User[]>([]);

    // Search Filtering
    const filteredUsers = useMemo(() => {
        const search = searchTerm.trim().toLowerCase();

        if (!search) return users;

        return users.filter((user) =>
            [
                user.name,
                user.mobile,
                user.uid,
                user.role,
                user.parentName,
                user.parentId,
                user.parentRole
            ].some((value) => value.toLowerCase().includes(search))
        );
    }, [users, searchTerm]);

    // Pagination
    const totalPages = Math.max(
        1,
        Math.ceil(filteredUsers.length / rowsPerPage)
    );

    const startIndex = (currentPage - 1) * rowsPerPage;

    const currentUsers = filteredUsers.slice(
        startIndex,
        startIndex + rowsPerPage
    );

    const startRecord = filteredUsers.length === 0 ? 0 : startIndex + 1;

    const endRecord = Math.min(
        startIndex + rowsPerPage,
        filteredUsers.length
    );

    // Refresh
    const handleRefresh = () => {
        setSearchTerm('');
        setCurrentPage(1);
    };

    // View User
    const handleView = (user: User) => {
        setSelectedUser(user);
        setModalType('view');
    };

    // Edit User
    const handleEdit = (user: User) => {
        setSelectedUser({ ...user });
        setModalType('edit');
    };

    // Save Edited User
    const handleSave = () => {
        if (!selectedUser) return;

        setUsers((previousUsers) =>
            previousUsers.map((user) =>
                user.id === selectedUser.id ? selectedUser : user
            )
        );

        setModalType(null);
        setSelectedUser(null);
    };

    return (
        <div className="user-directory-page">

            {/* Page Header */}
            <div className="directory-header">
                <h2>User Details Directory</h2>
            </div>

            {/* Main Directory Card */}
            <div className="directory-card">

                {/* Toolbar */}
                <div className="directory-toolbar">

                    {/* Search */}
                    <div className="directory-search">
                        <i className="pi pi-search" />

                        <input
                            type="text"
                            placeholder="Search by user, mobile, parent ID..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                            aria-label="Search users"
                        />

                        <span className="search-shortcut">
                            Ctrl+K
                        </span>
                    </div>

                    {/* Refresh Button */}
                    <button
                        type="button"
                        className="refresh-button"
                        onClick={handleRefresh}
                        title="Refresh directory"
                        aria-label="Refresh directory"
                    >
                        <i className="pi pi-sync" />
                    </button>

                </div>

                {/* Table */}
                <div className="directory-table-wrapper">
                    <table className="directory-table">

                        <thead>
                            <tr>
                                <th className="sr-column">SR</th>
                                <th className="user-column">USER DETAILS</th>
                                <th className="parent-column">PARENT DETAILS</th>
                                <th className="action-column">ACTION</th>
                            </tr>
                        </thead>

                        <tbody>
                            {currentUsers.length > 0 ? (
                                currentUsers.map((user, index) => (
                                    <tr key={user.id}>

                                        {/* Serial Number */}
                                        <td className="sr-column">
                                            <span className="serial-number">
                                                {String(startIndex + index + 1).padStart(2, '0')}
                                            </span>
                                        </td>

                                        {/* User Details */}
                                        <td className="user-column">
                                            <div className="user-details">

                                                <div
                                                    className="user-avatar"
                                                    style={{
                                                        backgroundColor: user.avatarColor
                                                    }}
                                                >
                                                    {user.initials}
                                                </div>

                                                <div className="user-information">

                                                    <div className="user-name-row">
                                                        <span className="user-name">
                                                            {user.name}
                                                        </span>

                                                        <span
                                                            className={`role-badge ${user.roleColor}`}
                                                        >
                                                            {user.role}
                                                        </span>
                                                    </div>

                                                    <div className="user-meta">
                                                        <span>{user.mobile}</span>

                                                        <span className="meta-dot">
                                                            •
                                                        </span>

                                                        <span>
                                                            UID: {user.uid}
                                                        </span>
                                                    </div>

                                                </div>
                                            </div>
                                        </td>

                                        {/* Parent Details */}
                                        <td className="parent-column">
                                            <div className="parent-information">

                                                <span className="parent-name">
                                                    {user.parentName}
                                                </span>

                                                <span className="parent-meta">
                                                    Parent ID: {user.parentId} ({user.parentRole})
                                                </span>

                                            </div>
                                        </td>

                                        {/* Actions */}
                                        <td className="action-column">
                                            <div className="action-buttons">

                                                <button
                                                    type="button"
                                                    title="View User"
                                                    aria-label={`View ${user.name}`}
                                                    onClick={() => handleView(user)}
                                                >
                                                    <i className="pi pi-eye" />
                                                </button>

                                                <button
                                                    type="button"
                                                    title="Edit User"
                                                    aria-label={`Edit ${user.name}`}
                                                    onClick={() => handleEdit(user)}
                                                >
                                                    <i className="pi pi-pencil" />
                                                </button>

                                                <button
                                                    type="button"
                                                    title="More Options"
                                                    aria-label={`More options for ${user.name}`}
                                                    onClick={() => handleView(user)}
                                                >
                                                    <i className="pi pi-ellipsis-v" />
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4}>
                                        <div className="empty-state">
                                            <i className="pi pi-users" />

                                            <h3>No Users Found</h3>

                                            <p>
                                                No users match your search.
                                                Try a different keyword.
                                            </p>

                                            <button
                                                type="button"
                                                onClick={() => setSearchTerm('')}
                                            >
                                                Clear Search
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

                {/* Table Footer */}
                <div className="directory-footer">
                    {/* Pagination */}
                    <div className="pagination-controls">

                        <span className="rows-label">
                            Rows per page:
                        </span>

                        <select
                            value={rowsPerPage}
                            onChange={(e) => {
                                setRowsPerPage(Number(e.target.value));
                                setCurrentPage(1);
                            }}
                            aria-label="Rows per page"
                        >
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={25}>25</option>
                            <option value={50}>50</option>
                        </select>

                        <span className="page-count">
                            {startRecord}–{endRecord} of {filteredUsers.length}
                        </span>

                        <div className="pagination-arrows">

                            <button
                                type="button"
                                disabled={currentPage === 1}
                                onClick={() =>
                                    setCurrentPage((page) => Math.max(1, page - 1))
                                }
                                aria-label="Previous page"
                            >
                                <i className="pi pi-angle-left" />
                            </button>

                            <button
                                type="button"
                                disabled={currentPage >= totalPages}
                                onClick={() =>
                                    setCurrentPage((page) =>
                                        Math.min(totalPages, page + 1)
                                    )
                                }
                                aria-label="Next page"
                            >
                                <i className="pi pi-angle-right" />
                            </button>

                        </div>

                    </div>

                </div>

            </div>

            {/* User Details Modal */}
            {selectedUser && modalType && (
                <div
                    className="directory-modal-overlay"
                    onClick={() => setModalType(null)}
                >
                    <div
                        className="directory-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-header">
                            <h3>
                                {modalType === 'edit'
                                    ? 'Edit User Details'
                                    : 'User Details'}
                            </h3>

                            <button
                                type="button"
                                onClick={() => setModalType(null)}
                                aria-label="Close modal"
                            >
                                <i className="pi pi-times" />
                            </button>
                        </div>

                        <div className="modal-body">

                            <div className="modal-field">
                                <label>User Name</label>
                                <input
                                    value={selectedUser.name}
                                    readOnly={modalType === 'view'}
                                    onChange={(e) =>
                                        setSelectedUser({
                                            ...selectedUser,
                                            name: e.target.value
                                        })
                                    }
                                />
                            </div>

                            <div className="modal-field">
                                <label>Mobile Number</label>
                                <input
                                    value={selectedUser.mobile}
                                    readOnly={modalType === 'view'}
                                    onChange={(e) =>
                                        setSelectedUser({
                                            ...selectedUser,
                                            mobile: e.target.value
                                        })
                                    }
                                />
                            </div>

                            <div className="modal-field">
                                <label>User ID</label>
                                <input
                                    value={selectedUser.uid}
                                    readOnly
                                />
                            </div>

                            <div className="modal-field">
                                <label>Role</label>
                                <input
                                    value={selectedUser.role}
                                    readOnly={modalType === 'view'}
                                    onChange={(e) =>
                                        setSelectedUser({
                                            ...selectedUser,
                                            role: e.target.value
                                        })
                                    }
                                />
                            </div>

                            <div className="modal-field">
                                <label>Parent Name</label>
                                <input
                                    value={selectedUser.parentName}
                                    readOnly={modalType === 'view'}
                                    onChange={(e) =>
                                        setSelectedUser({
                                            ...selectedUser,
                                            parentName: e.target.value
                                        })
                                    }
                                />
                            </div>

                            <div className="modal-field">
                                <label>Parent ID</label>
                                <input
                                    value={selectedUser.parentId}
                                    readOnly
                                />
                            </div>

                        </div>

                        <div className="modal-footer">
                            <button
                                type="button"
                                className="modal-cancel"
                                onClick={() => setModalType(null)}
                            >
                                Close
                            </button>

                            {modalType === 'edit' && (
                                <button
                                    type="button"
                                    className="modal-save"
                                    onClick={handleSave}
                                >
                                    Save Changes
                                </button>
                            )}
                        </div>

                    </div>
                </div>
            )}

            {/* Responsive Styling */}
            <style>{`
                .user-directory-page {
                    width: 100%;
                    min-height: 100vh;
                    padding: 16px;
                    box-sizing: border-box;
                    background: #F5F7FD;
                    color: #172B45;
                }

                /* Page Heading */

                .directory-header h2 {
                    font-size: 22px;
                    font-weight: 600;
                    margin: 0 0 18px;
                    color: #172B45;
                    letter-spacing: -0.3px;
                }

                /* Main Card */

                .directory-card {
                    width: 100%;
                    background: #FFFFFF;
                    border: 1px solid #E7ECF4;
                    border-radius: 12px;
                    box-shadow: 0 5px 20px rgba(30, 64, 120, 0.05);
                    overflow: hidden;
                }

                /* Toolbar */

                .directory-toolbar {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 18px;
                    min-height: 68px;
                    box-sizing: border-box;
                }

                .directory-search {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    width: 398px;
                    max-width: 100%;
                    height: 35px;
                    padding: 0 12px;
                    border: 1px solid #E2E8F0;
                    border-radius: 8px;
                    background: #FFFFFF;
                    box-sizing: border-box;
                }

                .directory-search i {
                    font-size: 14px;
                    color: #94A3B8;
                }

                .directory-search input {
                    flex: 1;
                    min-width: 0;
                    height: 100%;
                    border: none;
                    outline: none;
                    background: transparent;
                    color: #334155;
                    font-size: 14px;
                }

                .directory-search input::placeholder {
                    color: #94A3B8;
                }

                .search-shortcut {
                    font-size: 11px;
                    color: #94A3B8;
                    padding: 3px 5px;
                    border: 1px solid #E2E8F0;
                    border-radius: 4px;
                    white-space: nowrap;
                }

                .refresh-button {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 31px;
                    height: 31px;
                    border: 1px solid #E2E8F0;
                    border-radius: 7px;
                    background: #FFFFFF;
                    color: #52647D;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .refresh-button:hover {
                    color: #2563EB;
                    background: #EFF6FF;
                    border-color: #BFDBFE;
                }

                .refresh-button i {
                    font-size: 14px;
                }

                /* Table */

                .directory-table-wrapper {
                    width: 100%;
                    overflow-x: auto;
                }

                .directory-table {
                    width: 100%;
                    min-width: 700px;
                    border-collapse: collapse;
                    table-layout: fixed;
                }

                .directory-table thead {
                    background: #F8FAFC;
                }

                .directory-table th {
                    height: 40px;
                    padding: 0 14px;
                    border-top: 1px solid #EDF1F5;
                    border-bottom: 1px solid #E8EDF4;
                    color: #334155;
                    font-size: 12px;
                    font-weight: 600;
                    letter-spacing: 0.4px;
                    text-align: left;
                }

                .directory-table td {
                    height: 64px;
                    padding: 9px 14px;
                    border-bottom: 1px solid #F0F3F7;
                    box-sizing: border-box;
                    vertical-align: middle;
                }

                .directory-table tbody tr {
                    transition: background 0.15s ease;
                }

                .directory-table tbody tr:hover {
                    background: #FBFCFF;
                }

                .directory-table tbody tr:last-child td {
                    border-bottom: none;
                }

                .sr-column {
                    width: 7%;
                    padding-left: 20px !important;
                }

                .user-column {
                    width: 43%;
                }

                .parent-column {
                    width: 37%;
                }

                .action-column {
                    width: 13%;
                    text-align: center !important;
                }

                /* Serial Number */

                .serial-number {
                    font-size: 14px;
                    color: #526A88;
                }

                /* User Details */

                .user-details {
                    display: flex;
                    align-items: center;
                    gap: 11px;
                    min-width: 0;
                }

                .user-avatar {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 29px;
                    height: 29px;
                    min-width: 29px;
                    border-radius: 50%;
                    color: #2563EB;
                    font-size: 12px;
                    font-weight: 600;
                }

                .user-information {
                    min-width: 0;
                }

                .user-name-row {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 7px;
                    margin-bottom: 3px;
                }

                .user-name {
                    font-size: 14px;
                    font-weight: 600;
                    color: #172B45;
                }

                /* Role Badges */

                .role-badge {
                    display: inline-flex;
                    align-items: center;
                    padding: 3px 9px;
                    border-radius: 20px;
                    font-size: 11px;
                    font-weight: 500;
                    white-space: nowrap;
                }

                .role-badge.green {
                    background: #ECFDF5;
                    border: 1px solid #D1FAE5;
                    color: #059669;
                }

                .role-badge.blue {
                    background: #EFF6FF;
                    border: 1px solid #DBEAFE;
                    color: #2563EB;
                }

                .role-badge.orange {
                    background: #FFF7ED;
                    border: 1px solid #FED7AA;
                    color: #EA580C;
                }

                /* User Meta */

                .user-meta {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 7px;
                    color: #71839C;
                    font-size: 12px;
                }

                .meta-dot {
                    color: #CBD5E1;
                }

                /* Parent Information */

                .parent-information {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                    min-width: 0;
                }

                .parent-name {
                    color: #172B45;
                    font-size: 14px;
                    font-weight: 500;
                    overflow-wrap: anywhere;
                }

                .parent-meta {
                    color: #71839C;
                    font-size: 12px;
                }

                /* Actions */

                .action-buttons {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 12px;
                }

                .action-buttons button {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 17px;
                    height: 25px;
                    padding: 0;
                    border: none;
                    background: transparent;
                    color: #8295B0;
                    cursor: pointer;
                    transition: color 0.2s ease;
                }

                .action-buttons button:hover {
                    color: #2563EB;
                }

                .action-buttons i {
                    font-size: 13px;
                }

                /* Empty State */

                .empty-state {
                    min-height: 200px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                    padding: 20px;
                }

                .empty-state > i {
                    font-size: 29px;
                    color: #94A3B8;
                }

                .empty-state h3 {
                    margin: 12px 0 5px;
                    font-size: 16px;
                }

                .empty-state p {
                    color: #71839C;
                    font-size: 14px;
                }

                .empty-state button {
                    border: none;
                    background: #EFF6FF;
                    color: #2563EB;
                    padding: 8px 14px;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 13px;
                }

                /* Footer */

                .directory-footer {
                    min-height: 48px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 15px;
                    padding: 8px 20px;
                    border-top: 1px solid #EDF1F5;
                    box-sizing: border-box;
                }

                .directory-status {
                    display: flex;
                    align-items: center;
                    gap: 9px;
                    color: #8295B0;
                    font-size: 12px;
                }

                .status-dot {
                    color: #A8B5C8;
                }

                .pagination-controls {
                    display: flex;
                    align-items: center;
                    gap: 13px;
                    color: #52647D;
                    font-size: 12px;
                }

                .rows-label {
                    white-space: nowrap;
                }

                .pagination-controls select {
                    width: 45px;
                    height: 27px;
                    padding: 0 3px;
                    border: none;
                    border-bottom: 1px solid #D7E0EC;
                    outline: none;
                    background: #FFFFFF;
                    color: #172B45;
                    font-size: 13px;
                    cursor: pointer;
                }

                .page-count {
                    white-space: nowrap;
                }

                .pagination-arrows {
                    display: flex;
                    align-items: center;
                    gap: 7px;
                }

                .pagination-arrows button {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 21px;
                    height: 25px;
                    border: none;
                    background: transparent;
                    color: #64748B;
                    cursor: pointer;
                }

                .pagination-arrows button:disabled {
                    color: #CBD5E1;
                    cursor: not-allowed;
                }

                /* Modal */

                .directory-modal-overlay {
                    position: fixed;
                    inset: 0;
                    z-index: 9999;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 16px;
                    background: rgba(15, 23, 42, 0.35);
                }

                .directory-modal {
                    width: 100%;
                    max-width: 440px;
                    background: #FFFFFF;
                    border-radius: 12px;
                    box-shadow: 0 15px 40px rgba(15, 23, 42, 0.15);
                    overflow: hidden;
                }

                .modal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 17px 20px;
                    border-bottom: 1px solid #EDF1F5;
                }

                .modal-header h3 {
                    margin: 0;
                    font-size: 17px;
                    color: #172B45;
                }

                .modal-header button {
                    border: none;
                    background: transparent;
                    color: #64748B;
                    cursor: pointer;
                }

                .modal-body {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 14px;
                    padding: 20px;
                }

                .modal-field {
                    min-width: 0;
                }

                .modal-field label {
                    display: block;
                    margin-bottom: 6px;
                    font-size: 13px;
                    color: #64748B;
                }

                .modal-field input {
                    width: 100%;
                    height: 35px;
                    padding: 0 9px;
                    border: 1px solid #E2E8F0;
                    border-radius: 6px;
                    box-sizing: border-box;
                    font-size: 13px;
                    color: #172B45;
                    outline: none;
                }

                .modal-footer {
                    display: flex;
                    justify-content: flex-end;
                    gap: 10px;
                    padding: 14px 20px;
                    border-top: 1px solid #EDF1F5;
                }

                .modal-footer button {
                    padding: 9px 15px;
                    border-radius: 6px;
                    font-size: 13px;
                    cursor: pointer;
                }

                .modal-cancel {
                    background: #FFFFFF;
                    border: 1px solid #E2E8F0;
                    color: #52647D;
                }

                .modal-save {
                    background: #2563EB;
                    border: 1px solid #2563EB;
                    color: #FFFFFF;
                }

                /* Responsive Design */

                @media (max-width: 768px) {
                    .user-directory-page {
                        padding: 12px;
                    }

                    .directory-header h2 {
                        font-size: 20px;
                    }

                    .directory-toolbar {
                        padding: 13px;
                    }

                    .directory-footer {
                        flex-direction: column;
                        align-items: flex-start;
                        padding: 13px;
                    }

                    .pagination-controls {
                        width: 100%;
                        justify-content: space-between;
                        gap: 8px;
                    }

                    .directory-status {
                        font-size: 12px;
                    }
                }

                @media (max-width: 480px) {
                    .directory-search {
                        width: 100%;
                    }

                    .search-shortcut {
                        display: none;
                    }

                    .directory-table {
                        min-width: 680px;
                    }

                    .modal-body {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>

        </div>
    );
};

export default UserDetailsDirectory;
