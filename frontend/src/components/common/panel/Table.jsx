import { lazy, Suspense, useState } from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { Button } from 'react-bootstrap';

import { getValue } from 'utils/objects';
import SectionLoader from '../loaders/SectionLoader';
import './table.css';

const ConfirmModal = lazy(() => import('./modals/ConfirmModal'))
const DetailsModal = lazy(() => import('./modals/DetailsModal'))
const EditModal = lazy(() => import('./modals/EditModal'))
const CreateModal = lazy(() => import('./modals/CreateModal'))

const defaultTitles = (key) => String(key)
    .replace(/([A-Z])/g, ' $1')
    .replace(/[_-]/g, ' ')
    .replace(/^./, (char) => char.toUpperCase());

function Table({
    data = [],
    columns,
    showActions = false,
    actions,
    primaryField,
    emptyMessage = 'داده‌ای برای نمایش وجود ندارد.',
    rowStyle,

    isLoading,
    isFetching,

    editList,
    onEdit,

    detailsList,
    onDelete,

    createList,
    onCreate,
}) {
    const [deleteData, setDeleteData] = useState(null);
    const [detailsData, setDetailsData] = useState(null);
    const [editData, setEditData] = useState(null);
    const [createData, setCreateData] = useState(false);

    const extractColumns = (obj, prefix = '') => {
        const columns = [];

        Object.entries(obj).forEach(([key, value]) => {
            const path = prefix ? `${prefix}.${key}` : key;

            if (value && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date)) {
                columns.push(...extractColumns(value, path));
            } else {
                columns.push({ key: path, title: defaultTitles(key) });
            }
        });

        return columns;
    };

    const rows = Array.isArray(data) ? data : [];
    const selectedColumns = (columns?.length
        ? columns
        : rows[0]
            ? extractColumns(rows[0])
            : [])
        .map((column, index) => ({
            priority: 2,
            order: index + 1,
            type: 'text',
            ...column,
        }))
        .sort((a, b) => a.order - b.order);

    const actionList = actions ?? ['edit', 'delete'];

    const renderCell = (column, row, rowIndex) => {
        const rawValue = getValue(row, column.key);
        const value = column.render ? column.render(rawValue, row, rowIndex) : rawValue;

        switch (column.type) {
            case 'checkbox':
                return (
                    <input
                        type="checkbox"
                        checked={Boolean(value)}
                        onChange={(event) => column.onChange?.(event.target.checked, row, rowIndex)}
                        onClick={(event) => event.stopPropagation()}
                        aria-label={column.checkboxLabel || column.title}
                    />
                );

            case 'image': {
                const image = typeof value === 'string' ? value : value?.src;
                return image ? (
                    <img className="reusable-table-image" src={image} alt={column.alt?.(row) || column.title} />
                ) : (
                    <span className="reusable-table-image-placeholder">{column.fallback?.(row) || '—'}</span>
                );
            }

            case 'progress': {
                const progress = typeof value === 'object' && value !== null ? value : { value };
                const percent = Math.min(100, Math.max(0, Number(progress.value) || 0));
                return (
                    <div className="reusable-table-progress">
                        <div className="reusable-table-progress-track">
                            <div className="reusable-table-progress-fill" style={{ width: `${percent}%`, backgroundColor: progress.color || column.progressColor }} />
                        </div>
                        <span>{progress.label ?? `${percent}%`}</span>
                    </div>
                );
            }

            case 'boolean':
                if (column.render) return value;
                return value ? (column.trueText ?? 'بله') : (column.falseText ?? 'خیر');

            case 'badge':
                return <span className={column.badgeClass || 'reusable-table-badge'} style={column.badgeStyle}>{value ?? '—'}</span>;

            case 'link': {
                const link = typeof value === 'object' && value !== null ? value : { text: value, href: value };
                return link.href ? <a href={link.href} target={column.target || '_blank'} rel="noreferrer" style={column.linkStyle}>{link.text ?? link.href}</a> : (link.text ?? '—');
            }

            case 'list':
                return Array.isArray(value) ? value.join(column.separator ?? '، ') : (value ?? '—');

            case 'number':
            case 'currency':
                return value != null ? `${column.format ? column.format(value, row) : value} ${column.suffix || ''}` : '—';

            case 'date':
                return value ? (column.format ? column.format(value, row) : value) : '—';

            default:
                return value ?? '—';
        }
    };

    return (
        <>
            <div className="reusable-table-container">
                <div className="reusable-table-responsive">
                    <div className='d-flex flex-wrap gap-1 justify-content-between align-items-center py-4 px-4'>
                        <h3 className='fw-bolder fs-5 m-0'>جدول اطلاعات</h3>
                        <Button className='px-5' onClick={() => setCreateData(true)}>افزودن</Button>
                    </div>

                    {isLoading ? (
                        <SectionLoader size="35px" thickness="3px" />
                    ) : (
                        <table className="reusable-table text-center">

                            <thead>
                                <tr>
                                    {selectedColumns.map((column) => (
                                        <th key={column.key} style={{ width: column.width }} data-priority={column.priority}>
                                            {column.title ?? defaultTitles(column.key)}
                                        </th>
                                    ))}
                                    {showActions && <th className="reusable-table-actions-header">عملیات</th>}
                                </tr>
                            </thead>

                            <tbody>
                                {isFetching ? (
                                    <tr>
                                        <td colSpan={selectedColumns.length + (showActions ? 1 : 0)} className="reusable-table-empty"><SectionLoader size="35px" thickness="3px" /></td>
                                    </tr>
                                ) : (
                                    <>
                                        {rows.length ? rows.map((row, rowIndex) => (
                                            <tr
                                                key={row.id ?? rowIndex}
                                                onClick={() => setDetailsData(row, rowIndex)}
                                                onKeyDown={(event) => {
                                                    if (event.key === 'Enter' || event.key === ' ') {
                                                        event.preventDefault();
                                                        setDetailsData(row, rowIndex);
                                                    }
                                                }}
                                                tabIndex={0}
                                                className='reusable-table-clickable-row'
                                                style={rowStyle?.(row, rowIndex)}
                                            >
                                                {selectedColumns.map((column) => (
                                                    <td key={column.key} data-priority={column.priority} className={column.className} style={typeof column.cellStyle === 'function' ? column.cellStyle(row, rowIndex) : column.cellStyle}>
                                                        {renderCell(column, row, rowIndex)}
                                                    </td>
                                                ))}
                                                {showActions && (
                                                    <td className="reusable-table-actions-cell" onClick={(event) => event.stopPropagation()}>
                                                        <div className="reusable-table-actions">
                                                            {actionList.includes('edit') && onEdit && (
                                                                <button type="button" className="reusable-table-action edit" title="ویرایش" onClick={() => setEditData(row)}>
                                                                    <FiEdit2 size={16} />
                                                                </button>
                                                            )}
                                                            {actionList.includes('delete') && onDelete && (
                                                                <button type="button" className="reusable-table-action delete" title="حذف" onClick={() => setDeleteData(row)}>
                                                                    <FiTrash2 size={16} />
                                                                </button>
                                                            )}
                                                        </div>
                                                    </td>
                                                )}
                                            </tr>
                                        )) : (
                                            <tr>
                                                <td colSpan={selectedColumns.length + (showActions ? 1 : 0)} className="reusable-table-empty">{emptyMessage}</td>
                                            </tr>
                                        )}
                                    </>
                                )}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
            <Suspense fallback={null}>
                {!!deleteData && (
                    <ConfirmModal
                        onClose={() => setDeleteData(null)}
                        primaryInfo={getValue(deleteData, primaryField)}
                        onConfirm={() => onDelete?.(deleteData?.id)}
                        note="توجه: اطلاعات از پایگاه داده به صورت فیزیکی حذف نخواهد شد و صرفاً وضعیت آن به «غیرفعال» تغییر می‌یابد."
                        Icon={FiTrash2}
                        title='آیا از حذف اطلاعات اطمینان دارید ؟'
                        confirmText='حذف'
                    />
                )}
                {!!detailsData && (
                    <DetailsModal
                        onClose={() => setDetailsData(null)}
                        primaryInfo={getValue(detailsData, primaryField)}
                        list={detailsList}
                        data={detailsData}
                    />
                )}
                {!!editData && (
                    <EditModal
                        onClose={() => setEditData(null)}
                        primaryInfo={getValue(editData, primaryField)}
                        list={editList}
                        data={editData}
                        onConfirm={onEdit}
                    />
                )}
                {createData && (
                    <CreateModal
                        onClose={() => setCreateData(false)}
                        list={createList}
                        onConfirm={onCreate}
                    />
                )}
            </Suspense>
        </>
    );
}

export default Table;
