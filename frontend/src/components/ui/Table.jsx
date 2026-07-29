import React from 'react';

export const TableWrapper = ({ children, className = '' }) => (
  <div className={`table-wrapper ${className}`}>
    <table className="table">
      {children}
    </table>
  </div>
);

export const Table = ({ columns, data, keyField = 'id', onRowClick, emptyMessage = 'No data available' }) => {
  if (!data || data.length === 0) {
    return (
      <div className="table-wrapper">
        <div style={{ padding: '32px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
          {emptyMessage}
        </div>
      </div>
    );
  }

  return (
    <TableWrapper>
      <thead>
        <tr>
          {columns.map((col, idx) => (
            <th key={idx} style={col.style}>{col.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr 
            key={row[keyField]} 
            onClick={() => onRowClick && onRowClick(row)}
            style={{ cursor: onRowClick ? 'pointer' : 'default' }}
          >
            {columns.map((col, idx) => (
              <td key={idx}>
                {col.render ? col.render(row) : row[col.accessor]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </TableWrapper>
  );
};

export default Table;
