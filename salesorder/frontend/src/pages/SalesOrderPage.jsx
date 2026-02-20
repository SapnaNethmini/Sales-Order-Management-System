import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { clientsApi, itemsApi, ordersApi } from '../services/api';
import { TopBar, Button, FieldRow, FieldInput, FormSection } from '../components/UI';
import LineItemsTable from '../components/LineItemsTable';
import TotalsBox from '../components/TotalsBox';


const genInvoiceNo = () => 'ORD-' + String(Math.floor(Math.random() * 90000) + 10000);
const today        = () => new Date().toISOString().split('T')[0];
const emptyLine    = () => ({
  _key: Math.random(),
  itemCode: '', description: '', note: '',
  quantity: '', price: '', taxRate: 10,
  exclAmount: 0, taxAmount: 0, inclAmount: 0,
});
const calcLine = (l) => {
  const qty        = parseFloat(l.quantity) || 0;
  const price      = parseFloat(l.price)    || 0;
  const tax        = parseFloat(l.taxRate)  || 0;
  const exclAmount = +(qty * price).toFixed(2);
  const taxAmount  = +(exclAmount * tax / 100).toFixed(2);
  const inclAmount = +(exclAmount + taxAmount).toFixed(2);
  return { ...l, exclAmount, taxAmount, inclAmount };
};

export default function SalesOrderPage() {
  const { id }   = useParams();
  const isEdit   = !!id;
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  
  const { data: clients = [] } = useQuery({
    queryKey: ['clients'],
    queryFn: clientsApi.getAll,
  });

  
  const { data: items = [] } = useQuery({
    queryKey: ['items'],
    queryFn: itemsApi.getAll,
  });

  
  const { data: existingOrder } = useQuery({
    queryKey: ['order', id],
    queryFn: () => ordersApi.getById(id),
    enabled: isEdit,
  });

  
  const [form, setForm] = useState({
    invoiceNo: genInvoiceNo(), invoiceDate: today(),
    referenceNo: '', note: '',
    clientId: '', customerName: '',
    address1: '', address2: '', address3: '',
    suburb: '', state: '', postCode: '',
  });
  const [lines, setLines]   = useState([emptyLine()]);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg]       = useState(null);

  
  useEffect(() => {
    if (isEdit && existingOrder) {
      setForm({
        invoiceNo:    existingOrder.invoiceNo,
        invoiceDate:  existingOrder.invoiceDate,
        referenceNo:  existingOrder.referenceNo || '',
        note:         existingOrder.note        || '',
        clientId:     existingOrder.clientId    || '',
        customerName: existingOrder.customerName,
        address1:     existingOrder.address1    || '',
        address2:     existingOrder.address2    || '',
        address3:     existingOrder.address3    || '',
        suburb:       existingOrder.suburb      || '',
        state:        existingOrder.state       || '',
        postCode:     existingOrder.postCode    || '',
      });
      setLines(existingOrder.lines.map(l => ({ ...l, _key: Math.random() })));
    }
  }, [existingOrder, isEdit]);

  
  const createMutation = useMutation({
    mutationFn: ordersApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      setMsg({ type: 'success', text: 'Order saved successfully!' });
      setTimeout(() => navigate('/'), 1000);
    },
    onError: (e) => {
      setMsg({ type: 'error', text: e.message || 'Failed to save order.' });
      setSaving(false);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => ordersApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['order', id] });
      setMsg({ type: 'success', text: 'Order updated successfully!' });
      setTimeout(() => navigate('/'), 1000);
    },
    onError: (e) => {
      setMsg({ type: 'error', text: e.message || 'Failed to update order.' });
      setSaving(false);
    },
  });

  
  const setField = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleCustomer = (clientId) => {
    const c = clients.find(c => String(c.id) === String(clientId));
    if (!c) { setField('clientId', ''); return; }
    setForm(f => ({
      ...f,
      clientId:     c.id,
      customerName: c.name,
      address1:     c.address1 || '',
      address2:     c.address2 || '',
      address3:     c.address3 || '',
      suburb:       c.suburb   || '',
      state:        c.state    || '',
      postCode:     c.postCode || '',
    }));
  };

  const updateLine = useCallback((key, field, value) => {
    setLines(ls => ls.map(l => {
      if (l._key !== key) return l;
      let updated = { ...l, [field]: value };
      if (field === 'itemCode') {
        const item = items.find(i => i.itemCode === value);
        if (item) { updated.description = item.description; updated.price = item.price; }
      }
      if (field === 'description') {
        const item = items.find(i => i.description === value);
        if (item) { updated.itemCode = item.itemCode; updated.price = item.price; }
      }
      return calcLine(updated);
    }));
  }, [items]);

  const addLine    = () => setLines(ls => [...ls, emptyLine()]);
  const removeLine = (key) => setLines(ls => ls.filter(l => l._key !== key));

  const totalExcl = lines.reduce((s, l) => s + (l.exclAmount || 0), 0);
  const totalTax  = lines.reduce((s, l) => s + (l.taxAmount  || 0), 0);
  const totalIncl = lines.reduce((s, l) => s + (l.inclAmount || 0), 0);

  
  const handleSave = () => {
    if (!form.customerName) {
      setMsg({ type: 'error', text: 'Please select a customer.' });
      return;
    }
    setSaving(true);
    setMsg(null);

    const payload = {
      ...form,
      lines: lines.map((l, i) => ({
        id:          l.id || undefined,
        lineNumber:  i + 1,
        itemCode:    l.itemCode,
        description: l.description,
        note:        l.note,
        quantity:    parseFloat(l.quantity) || 0,
        price:       parseFloat(l.price)    || 0,
        taxRate:     parseFloat(l.taxRate)  || 0,
      })),
    };

    if (isEdit) {
      updateMutation.mutate({ id, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  
  return (
    <>
      <TopBar title={isEdit ? 'Edit Sales Order' : 'New Sales Order'} />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 20px' }}>

        {/* Nav bar */}
        <div className="no-print" style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
          <Button variant="ghost" size="sm" onClick={() => navigate('/')}>← Back</Button>
          <span style={{ fontSize: 12, color: '#64748b' }}>
            Home / <strong style={{ color: '#2563eb' }}>{isEdit ? 'Edit Order' : 'New Order'}</strong>
          </span>
          <div style={{ flex: 1 }} />
          <Button variant="ghost" size="sm" onClick={() => window.print()}>🖨 Print</Button>
          <Button variant="success" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving...' : '✓ Save Order'}
          </Button>
        </div>

        {/* Status message */}
        {msg && (
          <div className="no-print" style={{
            marginBottom: 16, padding: '10px 16px', borderRadius: 8, fontSize: 13, fontWeight: 500,
            background: msg.type === 'success' ? '#d1fae5' : '#fee2e2',
            color:      msg.type === 'success' ? '#065f46' : '#991b1b',
          }}>
            {msg.text}
          </div>
        )}

        {/* Form grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>

          {/* Customer section */}
          <FormSection title="Customer Information">
            <FieldRow label="Customer Name">
              <select
                style={{ flex: 1, padding: '7px 10px', 
                         border: '1.5px solid #cbd5e1', 
                         borderRadius: 7, 
                         fontFamily: 'DM Sans, sans-serif', 
                         fontSize: 13, outline: 'none', 
                         color: '#1e293b' }}
                value={form.clientId}
                onChange={e => handleCustomer(e.target.value)}
              >
                <option value="">— Select Customer —</option>
                {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </FieldRow>
            {[
              ['Address 1', 'address1'],
              ['Address 2', 'address2'],
              ['Address 3', 'address3'],
              ['Suburb',    'suburb'],
              ['State',     'state'],
              ['Post Code', 'postCode'],
            ].map(([lbl, key]) => (
              <FieldRow key={key} label={lbl}>
                <FieldInput value={form[key]} onChange={e => setField(key, e.target.value)} />
              </FieldRow>
            ))}
          </FormSection>

          {/* Invoice section */}
          <FormSection title="Invoice Details">
            <FieldRow label="Invoice No.">
              <FieldInput value={form.invoiceNo} onChange={e => setField('invoiceNo', e.target.value)} />
            </FieldRow>
            <FieldRow label="Invoice Date">
              <FieldInput type="date" value={form.invoiceDate} onChange={e => setField('invoiceDate', e.target.value)} />
            </FieldRow>
            <FieldRow label="Reference No.">
              <FieldInput value={form.referenceNo} onChange={e => setField('referenceNo', e.target.value)} />
            </FieldRow>
            <FieldRow label="Note" alignTop>
              <FieldInput rows={4} value={form.note} onChange={e => setField('note', e.target.value)} />
            </FieldRow>
          </FormSection>
        </div>

        {/* Line items */}
        <LineItemsTable
          lines={lines}
          items={items}
          onUpdateLine={updateLine}
          onAddLine={addLine}
          onRemoveLine={removeLine}
        />

        {/* Totals */}
        <TotalsBox totalExcl={totalExcl} totalTax={totalTax} totalIncl={totalIncl} />
      </div>
    </>
  );
}