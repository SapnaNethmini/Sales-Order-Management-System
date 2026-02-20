import { useQuery } from '@tanstack/react-query';
import { ordersApi } from '../services/api';
import { TopBar, Button, Card, Badge } from '../components/UI';
import { useNavigate } from 'react-router-dom';

const fmt = (n) => Number(n || 0).toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function HomePage() {
  const navigate = useNavigate();

  const { data: orders = [], isLoading, error } = useQuery({
    queryKey: ['orders'],           
    queryFn: ordersApi.getAll,      
  });


  return (
    <>
      <TopBar title="Sales Order Management — Home" />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: '#0f2744' }}>Sales Orders</h1>
            <p style={{ fontSize: 13, color: '#64748b' }}>{orders.length} orders total</p>
          </div>
          <Button variant="primary" onClick={() => navigate('/order/new')}>+ Add New</Button>
        </div>

        <Card>
          {isLoading && <div style={{ padding: 64, textAlign: 'center' }}>Loading orders...</div>}
          {error    && <div style={{ padding: 32, color: '#ef4444' }}>Error loading orders. Is the backend running?</div>}
          {!isLoading && orders.length === 0 && (
            <div style={{ padding: 64, textAlign: 'center', color: '#64748b' }}>
              No orders yet. Click Add New.
            </div>
          )}
          {!isLoading && orders.length > 0 && (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#0f2744' }}>
                  {['Invoice No.','Date','Customer','Reference','Items','Total Excl.','Total Incl.'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', color: '#bfdbfe', fontSize: 11, textAlign: 'left', textTransform: 'uppercase' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map((o, idx) => (
                  <tr
                    key={o.id}
                    onDoubleClick={() => navigate(`/order/${o.id}`)}
                    style={{ borderBottom: '1px solid #dbeafe', background: idx % 2 === 1 ? '#f8faff' : 'white', cursor: 'pointer' }}
                  >
                    <td style={{ padding: '11px 16px' }}><Badge>{o.invoiceNo}</Badge></td>
                    <td style={{ padding: '11px 16px' }}>{o.invoiceDate}</td>
                    <td style={{ padding: '11px 16px' }}><strong>{o.customerName}</strong></td>
                    <td style={{ padding: '11px 16px', color: '#64748b' }}>{o.referenceNo || '—'}</td>
                    <td style={{ padding: '11px 16px' }}>{o.lines?.length || 0}</td>
                    <td style={{ padding: '11px 16px', fontFamily: 'monospace' }}>$ {fmt(o.totalExcl)}</td>
                    <td style={{ padding: '11px 16px', fontFamily: 'monospace', fontWeight: 700, color: '#0f2744' }}>$ {fmt(o.totalIncl)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>
        <p style={{ marginTop: 10, fontSize: 11, color: '#94a3b8', textAlign: 'center' }}>
          Double-click a row to edit
        </p>
      </div>
    </>
  );
}