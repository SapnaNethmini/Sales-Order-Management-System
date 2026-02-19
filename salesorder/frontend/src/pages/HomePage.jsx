import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchOrders } from '../redux/slices/ordersSlice';
import { TopBar, Button, Card, Badge } from '../components/UI';

const fmt = (n) => Number(n || 0).toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list: orders, loading, error } = useSelector(s => s.orders);

  useEffect(() => { dispatch(fetchOrders()); }, [dispatch]);

  const columns = [
    { key: 'invoiceNo',    label: 'Invoice No.',   render: v => <Badge>{v}</Badge> },
    { key: 'invoiceDate',  label: 'Invoice Date' },
    { key: 'customerName', label: 'Customer',       render: v => <strong>{v}</strong> },
    { key: 'referenceNo',  label: 'Reference',      render: v => <span style={{color:'#64748b'}}>{v || '—'}</span> },
    { key: 'lines',        label: 'Items',           render: v => v?.length || 0 },
    { key: 'totalExcl',   label: 'Total Excl.',     render: v => <span style={{fontFamily:'DM Mono,monospace'}}>$ {fmt(v)}</span> },
    { key: 'totalIncl',   label: 'Total Incl.',     render: v => <span style={{fontFamily:'DM Mono,monospace',fontWeight:700,color:'#0f2744'}}>$ {fmt(v)}</span> },
  ];

  return (
    <>
      <TopBar title="Sales Order Management — Home" />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 20px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: '#0f2744', letterSpacing: '-0.02em' }}>Sales Orders</h1>
            <p style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>{orders.length} order{orders.length !== 1 ? 's' : ''} total</p>
          </div>
          <Button variant="primary" onClick={() => navigate('/order/new')}>+ Add New</Button>
        </div>

        {/* Table */}
        <Card>
          {loading && (
            <div style={{ padding: 64, textAlign: 'center', color: '#64748b' }}>Loading orders...</div>
          )}
          {error && (
            <div style={{ padding: 32, textAlign: 'center', color: '#ef4444' }}>
              Error loading orders. Make sure the backend is running.<br />
              <small>{error}</small>
            </div>
          )}
          {!loading && !error && orders.length === 0 && (
            <div style={{ padding: 64, textAlign: 'center', color: '#64748b' }}>
              <div style={{ fontSize: 42, marginBottom: 12, opacity: 0.4 }}>📋</div>
              No sales orders yet. Click <strong>Add New</strong> to create one.
            </div>
          )}
          {!loading && orders.length > 0 && (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#0f2744' }}>
                    {columns.map(c => (
                      <th key={c.key} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#bfdbfe', whiteSpace: 'nowrap' }}>
                        ▾ {c.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o, idx) => (
                    <tr
                      key={o.id}
                      className="orders-row"
                      style={{ borderBottom: '1px solid #dbeafe', background: idx % 2 === 1 ? '#f8faff' : 'white', transition: 'background 0.1s' }}
                      onDoubleClick={() => navigate(`/order/${o.id}`)}
                      title="Double-click to open"
                    >
                      {columns.map(c => (
                        <td key={c.key} style={{ padding: '11px 16px', fontSize: 13 }}>
                          {c.render ? c.render(o[c.key]) : o[c.key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
        <p style={{ marginTop: 10, fontSize: 11, color: '#94a3b8', textAlign: 'center' }}>Double-click a row to view or edit an order</p>
      </div>
    </>
  );
}
