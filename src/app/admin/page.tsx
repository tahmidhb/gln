'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { 
  TrendingUp, ShoppingCart, DollarSign, RefreshCw, Users, AlertTriangle, 
  Search, ArrowLeft, ArrowUpRight, CheckCircle2, Truck, Reply, Clock, 
  Settings, Save, Image as ImageIcon, Plus, Trash2, Edit3, ClipboardList, 
  Percent, FileText, Phone, UserCheck, Calendar, Scan, Info, Layers, MessageSquare
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Product } from '@/lib/products-data';

interface OrderRecord {
  id: string;
  date: string;
  customerName: string;
  phone: string;
  address: string;
  area: string;
  productId: string;
  productName: string;
  quantity: number;
  totalBill: number;
  paymentMethod: string;
  txId: string;
  courier: string;
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Returned';
  customerStatus: 'New' | 'Recurring';
}

const initialOrders: OrderRecord[] = [
  { id: 'ORD-1001', date: '2026-06-01', customerName: 'Nusrat Jahan', phone: '01711223344', address: 'Dhanmondi, Dhaka', area: 'Inside Dhaka', productId: 'PROD-009', productName: 'Advanced Snail 96 Mucin Power Essence', quantity: 1, totalBill: 1630, paymentMethod: 'bKash', txId: 'TRx90124', courier: 'Steadfast', status: 'Delivered', customerStatus: 'New' },
  { id: 'ORD-1002', date: '2026-06-01', customerName: 'Tanvir Rahman', phone: '01822334455', address: 'Banani, Dhaka', area: 'Inside Dhaka', productId: 'PROD-004', productName: 'Low pH Good Morning Gel Cleanser', quantity: 2, totalBill: 2460, paymentMethod: 'Nagad', txId: 'TXN88204', courier: 'Pathao', status: 'Confirmed', customerStatus: 'Recurring' },
  { id: 'ORD-1003', date: '2026-06-02', customerName: 'Sadia Islam', phone: '01933445566', address: 'Gulshan, Dhaka', area: 'Inside Dhaka', productId: 'PROD-013', productName: 'UV Aqua Rich Watery Essence', quantity: 1, totalBill: 1500, paymentMethod: 'COD', txId: '', courier: 'Steadfast', status: 'Shipped', customerStatus: 'New' },
  { id: 'ORD-1004', date: '2026-06-02', customerName: 'Amina Khatun', phone: '01755667788', address: 'Chittagong Town', area: 'Outside Dhaka', productId: 'PROD-005', productName: 'Niacinamide 10% + Zinc 1%', quantity: 1, totalBill: 1280, paymentMethod: 'Nagad', txId: 'NGD50124', courier: 'Steadfast', status: 'Returned', customerStatus: 'New' },
  { id: 'ORD-1005', date: '2026-06-03', customerName: 'Rashedul Islam', phone: '01511223344', address: 'Sylhet Sadar', area: 'Outside Dhaka', productId: 'PROD-001', productName: 'Salicylic Acid Daily Gentle Cleanser', quantity: 1, totalBill: 1420, paymentMethod: 'COD', txId: '', courier: 'REDX', status: 'Pending', customerStatus: 'New' },
  { id: 'ORD-1006', date: '2026-06-03', customerName: 'Jannat Ara', phone: '01766778899', address: 'Mirpur, Dhaka', area: 'Inside Dhaka', productId: 'PROD-015', productName: 'Ceramide Lip Balm', quantity: 3, totalBill: 1940, paymentMethod: 'bKash', txId: 'BK772091', courier: 'Steadfast', status: 'Pending', customerStatus: 'Recurring' }
];

const salesTrendData = [
  { name: '05-28', sales: 4200, orders: 3 },
  { name: '05-29', sales: 5800, orders: 4 },
  { name: '05-30', sales: 9200, orders: 7 },
  { name: '05-31', sales: 3100, orders: 2 },
  { name: '06-01', sales: 4090, orders: 2 },
  { name: '06-02', sales: 2780, orders: 2 },
  { name: '06-03', sales: 3360, orders: 2 }
];

const channelData = [
  { name: 'Website', revenue: 9800, orders: 7 },
  { name: 'Facebook', revenue: 5400, orders: 4 },
  { name: 'Instagram', revenue: 3800, orders: 3 },
  { name: 'WhatsApp', revenue: 2100, orders: 2 }
];

export default function AdminDashboard() {
  const [isMounted, setIsMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<'orders' | 'banners' | 'products' | 'promos' | 'skinlab'>('orders');
  
  // Database States loaded from file API
  const [orders, setOrders] = useState<OrderRecord[]>(initialOrders);
  const [productsList, setProductsList] = useState<Product[]>([]);
  const [bannersList, setBannersList] = useState<any[]>([]);
  const [promosList, setPromosList] = useState<any[]>([]);
  const [skinAnalyses, setSkinAnalyses] = useState<any[]>([]);

  // Search & Filters for orders
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');

  // Editors Editing Item States
  const [editingBannerIdx, setEditingBannerIdx] = useState<number | null>(null);
  const [editingProductIdx, setEditingProductIdx] = useState<number | null>(null);
  const [editingPromoIdx, setEditingPromoIdx] = useState<number | null>(null);

  // Persistence triggers
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // New Promo form states
  const [newPromoCode, setNewPromoCode] = useState('');
  const [newPromoDiscount, setNewPromoDiscount] = useState(10);
  const [newPromoDesc, setNewPromoDesc] = useState('');

  // Save changes back to local JSON
  const handleSaveChanges = async () => {
    setIsSaving(true);
    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          products: productsList,
          banners: bannersList,
          promos: promosList,
          skinAnalyses: skinAnalyses
        })
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert('Save failed: ' + (data.error || 'Server error'));
      }
    } catch (err) {
      console.error(err);
      alert('Error saving data to local filesystem API.');
    } finally {
      setIsSaving(false);
    }
  };

  // Image Upload handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'product' | 'banner', id: string, index?: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload-image', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        if (type === 'banner') {
          const idx = parseInt(id);
          setBannersList(prev => prev.map((b, i) => i === idx ? { ...b, img: data.url } : b));
        } else {
          setProductsList(prev => prev.map(p => {
            if (p.id === id) {
              const newImgs = [...p.images];
              const idx = index !== undefined ? index : 0;
              newImgs[idx] = { ...newImgs[idx], src: data.url };
              return { ...p, images: newImgs };
            }
            return p;
          }));
        }
      } else {
        alert('Image upload failed: ' + data.error);
      }
    } catch (err) {
      console.error(err);
      alert('Network error during image upload.');
    }
  };

  useEffect(() => {
    setIsMounted(true);
    // Load Dynamic Content
    fetch('/api/data')
      .then((res) => res.json())
      .then((data) => {
        if (data.products) setProductsList(data.products);
        if (data.banners) setBannersList(data.banners);
        if (data.promos) setPromosList(data.promos);
        if (data.skinAnalyses) setSkinAnalyses(data.skinAnalyses);
      })
      .catch((err) => console.error('Failed to load dynamic database configs:', err));
  }, []);

  // KPIs Calculations
  const kpis = useMemo(() => {
    const netOrders = orders.filter(o => o.status !== 'Returned');
    const grossRevenue = netOrders.reduce((acc, o) => acc + o.totalBill, 0);
    const aov = netOrders.length > 0 ? grossRevenue / netOrders.length : 0;
    const returnsCount = orders.filter(o => o.status === 'Returned').length;
    const rtoRate = orders.length > 0 ? (returnsCount / orders.length) * 100 : 0;
    const recurringCount = orders.filter(o => o.customerStatus === 'Recurring').length;
    const repeatRate = orders.length > 0 ? (recurringCount / orders.length) * 100 : 0;

    return {
      revenue: grossRevenue,
      netOrders: netOrders.length,
      aov,
      rtoRate,
      repeatRate
    };
  }, [orders]);

  const lowStockProducts = useMemo(() => {
    return productsList.filter(p => p.stock <= 3);
  }, [productsList]);

  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      const matchesSearch = (
        o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.phone.includes(orderSearch)
      );
      const matchesStatus = (orderStatusFilter === 'all' || o.status === orderStatusFilter);
      return matchesSearch && matchesStatus;
    });
  }, [orders, orderSearch, orderStatusFilter]);

  // Order Actions
  const handleStatusChange = (orderId: string, newStatus: OrderRecord['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
  };

  // Promo Code Actions
  const handleAddPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPromoCode.trim()) return;
    const newPromo = {
      code: newPromoCode.trim().toUpperCase(),
      discountPercent: newPromoDiscount,
      isActive: true,
      description: newPromoDesc || `${newPromoDiscount}% discount`
    };
    setPromosList(prev => [...prev, newPromo]);
    setNewPromoCode('');
    setNewPromoDesc('');
  };

  const handleTogglePromo = (code: string) => {
    setPromosList(prev => prev.map(p => p.code === code ? { ...p, isActive: !p.isActive } : p));
  };

  const handleDeletePromo = (code: string) => {
    if (confirm(`Delete promo code ${code}?`)) {
      setPromosList(prev => prev.filter(p => p.code !== code));
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] flex flex-col font-sans">
      {/* Admin Nav */}
      <header className="bg-[#1a3628] text-[#faf7f2] py-4 px-6 shadow-md sticky top-0 z-45">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <ArrowLeft className="w-5 h-5 text-[#c9a97a]" />
            </Link>
            <h1 className="font-serif font-light text-xl tracking-tight">
              gln<span className="text-[#c9a97a]">.</span> Admin Console
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            {saveSuccess && (
              <span className="text-xs bg-green-900/30 text-green-400 font-bold px-3 py-1.5 rounded border border-green-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-455" /> Code & Database Synced!
              </span>
            )}
            
            <button
              onClick={handleSaveChanges}
              disabled={isSaving}
              className="bg-[#c9a97a] hover:bg-[#b8916a] disabled:bg-gray-700 text-[#faf7f2] text-xs font-bold px-4 py-2.5 rounded-sm transition-all flex items-center gap-2 shadow cursor-pointer uppercase tracking-wider"
            >
              {isSaving ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" /> Save Changes
                </>
              )}
            </button>
            <span className="text-xs bg-[#2c5545] text-white font-bold px-3 py-1.5 rounded-full select-none uppercase tracking-wider border border-[#c9a97a]/35 flex items-center gap-1">
              <Settings className="w-3.5 h-3.5 animate-spin" /> System Operations
            </span>
          </div>
        </div>
      </header>

      {/* Admin Tab Controls */}
      <div className="bg-[#1a3628]/5 border-b border-[#e8ddd0]">
        <div className="max-w-7xl mx-auto px-6 flex gap-1 sm:gap-2 overflow-x-auto">
          {[
            { id: 'orders', label: 'KPIs & Live Orders', icon: <ClipboardList className="w-4 h-4" /> },
            { id: 'banners', label: 'Banners Editor', icon: <ImageIcon className="w-4 h-4" /> },
            { id: 'products', label: 'Catalogue & Discounts', icon: <Percent className="w-4 h-4" /> },
            { id: 'promos', label: 'Promo Coupons', icon: <TagIcon className="w-4 h-4" /> },
            { id: 'skinlab', label: 'AI Skin Lab Research', icon: <Scan className="w-4 h-4" /> }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`py-4 px-4 text-xs font-bold tracking-widest uppercase border-b-2 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                activeTab === t.id
                  ? 'border-[#c9a97a] text-[#1a3628] bg-[#c9a97a]/5'
                  : 'border-transparent text-gray-500 hover:text-[#1a3628] hover:border-gray-300'
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8">
        
        {/* ========================================== */}
        {/* 1. TAB: ORDERS & OPERATIONS */}
        {/* ========================================== */}
        {activeTab === 'orders' && (
          <div className="space-y-8 animate-fade-in">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {[
                { label: 'Net Revenue', val: `৳${kpis.revenue.toLocaleString()}`, icon: <DollarSign className="w-6 h-6" /> },
                { label: 'Net Orders', val: kpis.netOrders, icon: <ShoppingCart className="w-6 h-6" /> },
                { label: 'Avg Order Value', val: `৳${Math.round(kpis.aov).toLocaleString()}`, icon: <TrendingUp className="w-6 h-6" /> },
                { label: 'RTO Return Rate', val: `${kpis.rtoRate.toFixed(1)}%`, icon: <Reply className="w-6 h-6" /> },
                { label: 'Repeat Rate', val: `${kpis.repeatRate.toFixed(1)}%`, icon: <Users className="w-6 h-6" /> }
              ].map((k, idx) => (
                <div key={idx} className="bg-white p-6 rounded-sm border border-[#e8ddd0] shadow-xs flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#1a3628]/5 text-[#1a3628] rounded-full flex items-center justify-center">
                    {k.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">{k.label}</span>
                    <span className="text-lg font-extrabold text-[#1a3628]">{k.val}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            {isMounted && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* sales trend area chart */}
                <div className="bg-white p-6 rounded-sm border border-[#e8ddd0] shadow-xs lg:col-span-2 flex flex-col h-[320px]">
                  <h3 className="font-serif text-sm font-bold text-[#1a3628] mb-4 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-[#c9a97a]" /> Daily Sales & Orders Trend (Last 7 Days)
                  </h3>
                  <div className="flex-1 w-full text-xs">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={salesTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#1a3628" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#1a3628" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(18,25,21,0.06)" />
                        <XAxis dataKey="name" stroke="#8a8a8a" fontSize={10} />
                        <YAxis stroke="#8a8a8a" fontSize={10} />
                        <Tooltip contentStyle={{ fontSize: '11px', fontFamily: 'sans-serif' }} />
                        <Area type="monotone" dataKey="sales" stroke="#1a3628" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" name="Sales (BDT)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Conversion Matrix */}
                <div className="bg-white p-6 rounded-sm border border-[#e8ddd0] shadow-xs flex flex-col h-[320px]">
                  <h3 className="font-serif text-sm font-bold text-[#1a3628] mb-4 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-[#c9a97a]" /> Multi-Channel Conversion Matrix
                  </h3>
                  <div className="flex-1 w-full text-xs">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={channelData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(18,25,21,0.06)" />
                        <XAxis dataKey="name" stroke="#8a8a8a" fontSize={10} />
                        <YAxis stroke="#8a8a8a" fontSize={10} />
                        <Tooltip contentStyle={{ fontSize: '11px' }} />
                        <Bar dataKey="revenue" fill="#c9a97a" radius={[4, 4, 0, 0]} name="Revenue (BDT)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {/* Sourcing alerts & table row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* stock warning panel */}
              <div className="bg-white p-6 rounded-sm border border-[#e8ddd0] shadow-xs lg:col-span-1 flex flex-col gap-6">
                <div>
                  <h3 className="font-serif text-sm font-bold text-red-700 flex items-center gap-1.5 mb-4">
                    <AlertTriangle className="w-4 h-4 text-red-655" /> Sourcing Alerts (Stock &le; 3)
                  </h3>
                  <div className="space-y-3">
                    {lowStockProducts.map(p => (
                      <div key={p.id} className="flex justify-between items-center p-3 bg-red-50 rounded border border-red-100 text-xs">
                        <div>
                          <div className="font-bold text-[#1a3628]">{p.brand} {p.name}</div>
                          <div className="text-[10px] text-gray-500">ID: {p.id} | Price: ৳{p.price}</div>
                        </div>
                        <span className="px-2.5 py-1 bg-red-600 text-white font-bold rounded-sm">
                          {p.stock} units
                        </span>
                      </div>
                    ))}
                    {lowStockProducts.length === 0 && (
                      <p className="text-xs text-gray-500 text-center py-6">All inventory levels are currently healthy!</p>
                    )}
                  </div>
                </div>

                <div className="bg-[#faf7f2] border border-[#e8ddd0] rounded p-4 text-xs space-y-2">
                  <h4 className="font-bold text-[#1a3628] flex items-center gap-1"><Info className="w-3.5 h-3.5" /> Courier Sync Instructions</h4>
                  <p className="text-gray-500 leading-relaxed font-light">
                    1. Double check incoming bKash statements.<br />
                    2. Confirm orders to automatically register packaging.<br />
                    3. Steadfast API pulls confirmed listings every hour.
                  </p>
                </div>
              </div>

              {/* Live Orders table */}
              <div className="bg-white p-6 rounded-sm border border-[#e8ddd0] shadow-xs lg:col-span-2 flex flex-col">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <h3 className="font-serif text-sm font-bold text-[#1a3628] flex items-center gap-1.5">
                    <ClipboardList className="w-4 h-4 text-[#c9a97a]" /> Live Transactions & Order Pipeline
                  </h3>
                  
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                      <input 
                        type="text" 
                        placeholder="Search name, phone..."
                        value={orderSearch}
                        onChange={e => setOrderSearch(e.target.value)}
                        className="pl-8 pr-3 py-1 border border-[#e8ddd0] rounded-sm text-xs outline-none bg-[#faf7f2] focus:bg-white"
                      />
                    </div>
                    <select
                      value={orderStatusFilter}
                      onChange={e => setOrderStatusFilter(e.target.value)}
                      className="px-2 py-1 border border-[#e8ddd0] rounded-sm text-xs bg-[#faf7f2] cursor-pointer outline-none"
                    >
                      <option value="all">All States</option>
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Returned">Returned</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#faf7f2] text-[#1a3628] border-b border-[#e8ddd0] font-bold">
                        <th className="p-3">ID / Date</th>
                        <th className="p-3">Customer Details</th>
                        <th className="p-3">Bill & Method</th>
                        <th className="p-3">Courier</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.map(o => (
                        <tr key={o.id} className="border-b border-[#e8ddd0]/35 hover:bg-[#faf7f2]/40">
                          <td className="p-3">
                            <div className="font-bold text-[#1a3628]">{o.id}</div>
                            <div className="text-[10px] text-gray-400">{o.date}</div>
                            <span className="text-[9px] px-1.5 py-0.5 rounded-sm bg-[#c9a97a]/10 text-[#c9a97a] font-semibold">{o.customerStatus}</span>
                          </td>
                          <td className="p-3">
                            <div className="font-bold">{o.customerName}</div>
                            <div>{o.phone}</div>
                            <div className="text-[10px] text-gray-500 truncate max-w-[150px]">{o.address}</div>
                          </td>
                          <td className="p-3">
                            <div className="font-bold text-[#1a3628]">৳{o.totalBill}</div>
                            <div className="text-[10px] text-gray-500">Method: {o.paymentMethod}</div>
                            {o.txId && o.txId !== 'Pending' && (
                              <div className="text-[9px] text-gray-400 font-mono">TxID: {o.txId}</div>
                            )}
                          </td>
                          <td className="p-3 text-gray-500">
                            {o.courier}
                          </td>
                          <td className="p-3">
                            <select
                              value={o.status}
                              onChange={e => handleStatusChange(o.id, e.target.value as any)}
                              className={`px-2 py-1 rounded-sm text-[10px] font-bold border border-[#e8ddd0] outline-none cursor-pointer ${
                                o.status === 'Delivered' ? 'bg-green-50 text-green-700 border-green-200' :
                                o.status === 'Pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                                o.status === 'Confirmed' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                o.status === 'Shipped' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                                'bg-red-50 text-red-700 border-red-200'
                              }`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Confirmed">Confirmed</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Returned">Returned</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* 2. TAB: BANNERS EDITOR */}
        {/* ========================================== */}
        {activeTab === 'banners' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center border-b border-[#e8ddd0] pb-4">
              <div>
                <h2 className="font-serif text-xl text-[#1a3628]">Hero Slides & Banner Content</h2>
                <p className="text-xs text-gray-500 font-light mt-1">Customize the sliding hero images and headings displayed on the homepage.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {bannersList.map((banner, index) => (
                <div key={index} className="bg-white border border-[#e8ddd0] rounded-sm p-6 shadow-xs flex flex-col md:flex-row gap-6">
                  {/* Image View / Uploader */}
                  <div className="w-full md:w-64 flex flex-col gap-3">
                    <div className="relative aspect-video rounded overflow-hidden bg-gray-100 border border-[#e8ddd0] shadow-inner">
                      <Image src={banner.img} alt={banner.title} fill className="object-cover" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">Change Banner Image</label>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={e => handleFileUpload(e, 'banner', index.toString())}
                        className="text-xs file:mr-2 file:py-1 file:px-2 file:border-0 file:text-[10px] file:font-bold file:bg-[#1a3628] file:text-white file:rounded-sm file:cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Banner Content inputs */}
                  <div className="flex-1 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] font-bold uppercase text-gray-400 mb-1">Badge Tag Label</label>
                        <input 
                          type="text" 
                          value={banner.label}
                          onChange={e => {
                            const val = e.target.value;
                            setBannersList(prev => prev.map((b, i) => i === index ? { ...b, label: val } : b));
                          }}
                          className="w-full border border-[#e8ddd0] rounded-sm px-3 py-2 text-xs font-light text-[#1a3628] bg-white outline-none focus:border-[#c9a97a]"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold uppercase text-gray-400 mb-1">Button Call-to-Action</label>
                        <input 
                          type="text" 
                          value={banner.cta}
                          onChange={e => {
                            const val = e.target.value;
                            setBannersList(prev => prev.map((b, i) => i === index ? { ...b, cta: val } : b));
                          }}
                          className="w-full border border-[#e8ddd0] rounded-sm px-3 py-2 text-xs font-light text-[#1a3628] bg-white outline-none focus:border-[#c9a97a]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold uppercase text-gray-400 mb-1">Slide Headline (Title)</label>
                      <textarea 
                        rows={2}
                        value={banner.title}
                        onChange={e => {
                          const val = e.target.value;
                          setBannersList(prev => prev.map((b, i) => i === index ? { ...b, title: val } : b));
                        }}
                        className="w-full border border-[#e8ddd0] rounded-sm px-3 py-2 text-xs font-light text-[#1a3628] bg-white outline-none focus:border-[#c9a97a]"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold uppercase text-gray-400 mb-1">Description / Subtext</label>
                      <textarea 
                        rows={3}
                        value={banner.desc}
                        onChange={e => {
                          const val = e.target.value;
                          setBannersList(prev => prev.map((b, i) => i === index ? { ...b, desc: val } : b));
                        }}
                        className="w-full border border-[#e8ddd0] rounded-sm px-3 py-2 text-xs font-light text-[#1a3628] bg-white outline-none focus:border-[#c9a97a]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* 3. TAB: PRODUCTS CATALOGUE & PRICING */}
        {/* ========================================== */}
        {activeTab === 'products' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center border-b border-[#e8ddd0] pb-4">
              <div>
                <h2 className="font-serif text-xl text-[#1a3628]">Catalogue Products, Stock & Dynamic Discounts</h2>
                <p className="text-xs text-gray-500 font-light mt-1">Modify prices, update inventory stock parameters, change pictures, and toggle discounts directly.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {productsList.map((product, index) => {
                const discountedPrice = product.discountPercent 
                  ? Math.round(product.price * (1 - product.discountPercent / 100))
                  : product.price;

                return (
                  <div key={product.id} className="bg-white border border-[#e8ddd0] rounded-sm p-6 shadow-xs flex flex-col justify-between">
                    <div className="space-y-4">
                      {/* Product Header details */}
                      <div className="flex gap-4">
                        <div className="relative w-20 h-20 rounded bg-gray-50 border border-[#e8ddd0] overflow-hidden flex-shrink-0">
                          {product.images[0] && (
                            <Image src={product.images[0].src} alt={product.name} fill className="object-cover" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <span className="text-[9px] font-bold text-[#c9a97a] tracking-widest uppercase">{product.brand} · {product.origin}</span>
                          <h3 className="font-serif text-base font-semibold text-[#1a3628] truncate leading-snug">{product.name}</h3>
                          <div className="text-[10px] text-gray-400 mt-0.5">ID: {product.id} | Category: {product.category}</div>
                        </div>
                      </div>

                      {/* Image Upload Row */}
                      <div className="bg-[#faf7f2] p-3 rounded border border-[#e8ddd0]/55 grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <label className="block text-[9px] font-bold text-gray-500 uppercase mb-1">Change Main Image</label>
                          <input 
                            type="file"
                            accept="image/*"
                            onChange={e => handleFileUpload(e, 'product', product.id, 0)}
                            className="text-[10px] w-full"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-gray-500 uppercase mb-1">Change Model Image</label>
                          <input 
                            type="file"
                            accept="image/*"
                            onChange={e => handleFileUpload(e, 'product', product.id, 3)}
                            className="text-[10px] w-full"
                          />
                        </div>
                      </div>

                      {/* Inventory Inputs */}
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[9px] font-bold uppercase text-gray-400 mb-1">Stock (Units)</label>
                          <input 
                            type="number"
                            value={product.stock}
                            onChange={e => {
                              const val = parseInt(e.target.value) || 0;
                              setProductsList(prev => prev.map(p => p.id === product.id ? { ...p, stock: val } : p));
                            }}
                            className="w-full border border-[#e8ddd0] rounded-sm px-2.5 py-1.5 text-xs text-[#1a3628] bg-white outline-none focus:border-[#c9a97a]"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold uppercase text-gray-400 mb-1">Cost Price (৳)</label>
                          <input 
                            type="number"
                            value={product.costPrice}
                            onChange={e => {
                              const val = parseInt(e.target.value) || 0;
                              setProductsList(prev => prev.map(p => p.id === product.id ? { ...p, costPrice: val } : p));
                            }}
                            className="w-full border border-[#e8ddd0] rounded-sm px-2.5 py-1.5 text-xs text-[#1a3628] bg-white outline-none focus:border-[#c9a97a]"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold uppercase text-gray-400 mb-1">Retail Price (৳)</label>
                          <input 
                            type="number"
                            value={product.price}
                            onChange={e => {
                              const val = parseInt(e.target.value) || 0;
                              setProductsList(prev => prev.map(p => p.id === product.id ? { ...p, price: val } : p));
                            }}
                            className="w-full border border-[#e8ddd0] rounded-sm px-2.5 py-1.5 text-xs text-[#1a3628] bg-white outline-none focus:border-[#c9a97a]"
                          />
                        </div>
                      </div>

                      {/* Discount configuration */}
                      <div className="bg-[#c9a97a]/5 p-4 border border-[#c9a97a]/20 rounded-sm">
                        <div className="flex items-center justify-between gap-4 mb-2">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-[#c9a97a] flex items-center gap-1">
                            <Percent className="w-3.5 h-3.5" /> Product Discount
                          </label>
                          <div className="flex items-center gap-2">
                            <input 
                              type="number"
                              min="0"
                              max="90"
                              value={product.discountPercent || 0}
                              onChange={e => {
                                const val = Math.min(90, Math.max(0, parseInt(e.target.value) || 0));
                                setProductsList(prev => prev.map(p => p.id === product.id ? { ...p, discountPercent: val } : p));
                              }}
                              className="w-16 border border-[#e8ddd0] rounded-sm px-2 py-1 text-xs text-center font-bold text-red-655 bg-white"
                            />
                            <span className="text-xs font-bold text-[#c9a97a]">% OFF</span>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-baseline text-xs">
                          <span className="text-gray-500 font-light">Resulting Sale Price:</span>
                          <span className="font-bold text-[#1a3628] text-sm">
                            ৳{discountedPrice.toLocaleString()} 
                            {product.discountPercent ? <span className="text-[10px] text-red-600 font-normal ml-1">(Saved ৳{(product.price - discountedPrice).toLocaleString()})</span> : null}
                          </span>
                        </div>
                      </div>

                      {/* Text Overrides */}
                      <div className="space-y-2.5 pt-2">
                        <div>
                          <label className="block text-[9px] font-bold uppercase text-gray-400 mb-0.5">Short Active Info</label>
                          <input 
                            type="text"
                            value={product.active}
                            onChange={e => {
                              const val = e.target.value;
                              setProductsList(prev => prev.map(p => p.id === product.id ? { ...p, active: val } : p));
                            }}
                            className="w-full border border-[#e8ddd0] rounded-sm px-3 py-1.5 text-xs text-[#1a3628] bg-white outline-none focus:border-[#c9a97a]"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold uppercase text-gray-400 mb-0.5">Description Summary</label>
                          <textarea 
                            rows={2}
                            value={product.description}
                            onChange={e => {
                              const val = e.target.value;
                              setProductsList(prev => prev.map(p => p.id === product.id ? { ...p, description: val } : p));
                            }}
                            className="w-full border border-[#e8ddd0] rounded-sm px-3 py-1.5 text-xs text-[#1a3628] bg-white outline-none focus:border-[#c9a97a] font-light leading-relaxed"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* 4. TAB: PROMO COUPONS */}
        {/* ========================================== */}
        {activeTab === 'promos' && (
          <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
            <div className="flex justify-between items-center border-b border-[#e8ddd0] pb-4">
              <div>
                <h2 className="font-serif text-xl text-[#1a3628]">Promo Codes (Checkout Coupons)</h2>
                <p className="text-xs text-gray-500 font-light mt-1">Manage discount coupon promo codes that customers can enter on the checkout popup drawer.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              {/* Left Column: Create Code */}
              <div className="bg-white border border-[#e8ddd0] rounded-sm p-6 shadow-xs space-y-4">
                <h3 className="font-serif text-base font-semibold text-[#1a3628] border-b border-[#f2ede6] pb-3">Create Promo Code</h3>
                <form onSubmit={handleAddPromo} className="space-y-4">
                  <div>
                    <label className="block text-[9px] font-bold uppercase text-gray-400 mb-1">Coupon Code</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. WELCOME20"
                      value={newPromoCode}
                      onChange={e => setNewPromoCode(e.target.value.toUpperCase())}
                      className="w-full border border-[#e8ddd0] rounded-sm px-3 py-2 text-xs font-semibold text-[#1a3628] bg-white uppercase outline-none focus:border-[#c9a97a]"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold uppercase text-gray-400 mb-1">Discount Percent (%)</label>
                    <input 
                      type="number"
                      required
                      min="1"
                      max="95"
                      value={newPromoDiscount}
                      onChange={e => setNewPromoDiscount(Math.min(95, Math.max(1, parseInt(e.target.value) || 0)))}
                      className="w-full border border-[#e8ddd0] rounded-sm px-3 py-2 text-xs font-bold text-[#1a3628] bg-white outline-none focus:border-[#c9a97a]"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold uppercase text-gray-400 mb-1">Description</label>
                    <input 
                      type="text"
                      placeholder="e.g. New customer 20% discount"
                      value={newPromoDesc}
                      onChange={e => setNewPromoDesc(e.target.value)}
                      className="w-full border border-[#e8ddd0] rounded-sm px-3 py-2 text-xs font-light text-[#1a3628] bg-white outline-none focus:border-[#c9a97a]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#1a3628] text-[#faf7f2] text-xs font-bold uppercase tracking-wider py-3 hover:bg-[#2c5545] transition-all flex items-center justify-center gap-1.5 rounded-sm cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Create Coupon
                  </button>
                </form>
              </div>

              {/* Right Column: Promos list */}
              <div className="bg-white border border-[#e8ddd0] rounded-sm p-6 shadow-xs md:col-span-2 space-y-4">
                <h3 className="font-serif text-base font-semibold text-[#1a3628] border-b border-[#f2ede6] pb-3">Active Coupons Database</h3>
                <div className="divide-y divide-[#e8ddd0]/55">
                  {promosList.map((promo) => (
                    <div key={promo.code} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-extrabold text-[#1a3628] bg-[#f2ede6] px-2.5 py-1 border border-[#e8ddd0] rounded-sm">
                            {promo.code}
                          </span>
                          <span className="text-sm text-green-700 font-extrabold">{promo.discountPercent}% OFF</span>
                        </div>
                        <p className="text-xs text-gray-500 font-light mt-1.5 leading-relaxed">{promo.description}</p>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        {/* Toggle active */}
                        <button
                          onClick={() => handleTogglePromo(promo.code)}
                          className={`px-3 py-1.5 text-[10px] font-bold tracking-wider rounded-sm uppercase transition-all border cursor-pointer ${
                            promo.isActive 
                              ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                              : 'bg-gray-55 text-gray-500 border-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          {promo.isActive ? 'Active' : 'Disabled'}
                        </button>
                        
                        {/* Delete promo */}
                        <button
                          onClick={() => handleDeletePromo(promo.code)}
                          className="p-1.5 border border-red-200 rounded-sm text-red-650 hover:bg-red-50 hover:text-red-750 transition-all cursor-pointer"
                          title="Delete promo code"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {promosList.length === 0 && (
                    <p className="text-xs text-gray-500 text-center py-8">No promo codes registered yet.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* 5. TAB: AI SKIN LAB RESEARCH */}
        {/* ========================================== */}
        {activeTab === 'skinlab' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center border-b border-[#e8ddd0] pb-4">
              <div>
                <h2 className="font-serif text-xl text-[#1a3628]">AI Skin Analyzer Research Gallery</h2>
                <p className="text-xs text-gray-500 font-light mt-1">Review diagnostic logs, uploaded selfies, and customer details to track skin types and follow up with orders.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skinAnalyses.map((analysis) => {
                const healthScore = Math.round(
                  analysis.result.hydration * 0.4 + 
                  (100 - analysis.result.sebum) * 0.4 + 
                  (100 - analysis.result.redness) * 0.2
                );

                return (
                  <div key={analysis.id} className="bg-white border border-[#e8ddd0] rounded-sm overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
                    {/* Header info */}
                    <div className="p-5 space-y-4">
                      <div className="flex justify-between items-start border-b border-[#e8ddd0]/35 pb-3">
                        <div>
                          <h4 className="font-bold text-sm text-[#1a3628]">{analysis.name}</h4>
                          <div className="text-[10px] text-gray-400 mt-0.5 flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> {analysis.date}
                          </div>
                        </div>
                        <span className="text-[9px] font-bold tracking-widest text-[#c9a97a] uppercase bg-[#c9a97a]/10 px-2 py-0.5 rounded-sm">
                          {analysis.result.skinType} Type
                        </span>
                      </div>

                      {/* Patient Selfie & Indicators */}
                      <div className="flex gap-4 items-center">
                        <div className="relative w-24 h-24 rounded border border-[#e8ddd0]/80 overflow-hidden bg-gray-50 flex-shrink-0">
                          <Image src={analysis.imageUrl} alt="Skin analyzer photograph" fill className="object-cover" />
                        </div>
                        
                        <div className="flex-1 space-y-2 text-xs">
                          <div>
                            <span className="font-bold text-[#1a3628] block">Detected Concern:</span>
                            <span className="text-red-700 font-semibold">{analysis.result.concern}</span>
                          </div>
                          <div>
                            <span className="font-bold text-[#1a3628] block">Overall Skin Score:</span>
                            <span className="font-bold text-green-700">{healthScore} / 100</span>
                          </div>
                        </div>
                      </div>

                      {/* Scores detail */}
                      <div className="grid grid-cols-3 gap-2 bg-[#faf7f2] p-3 rounded-sm border border-[#e8ddd0]/55 text-center text-[10px]">
                        <div>
                          <div className="text-gray-400 uppercase tracking-widest font-bold">Water</div>
                          <div className="font-extrabold text-[#1a3628] text-xs mt-0.5">{analysis.result.hydration}%</div>
                        </div>
                        <div>
                          <div className="text-gray-400 uppercase tracking-widest font-bold">Sebum</div>
                          <div className="font-extrabold text-[#1a3628] text-xs mt-0.5">{analysis.result.sebum}%</div>
                        </div>
                        <div>
                          <div className="text-gray-400 uppercase tracking-widest font-bold">Redness</div>
                          <div className="font-extrabold text-[#1a3628] text-xs mt-0.5">{analysis.result.redness}%</div>
                        </div>
                      </div>
                    </div>

                    {/* WhatsApp Action and Contact info footer */}
                    <div className="bg-[#1a3628]/5 border-t border-[#e8ddd0] p-4 flex items-center justify-between gap-4 text-xs">
                      <div className="flex items-center gap-1 text-gray-500 font-light">
                        <Phone className="w-3.5 h-3.5 text-gray-400" /> {analysis.phone}
                      </div>
                      
                      <a
                        href={`https://wa.me/${analysis.phone.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(analysis.name)}!%20I%20reviewed%20your%2520skin%20analysis%20report%20from%20Glow%20Like%20Nothing.%20Would%20you%20like%20to%20place%20your%20order%20for%20the%20recommended%20skincare%20routine?`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#25D366] hover:bg-[#1ebe5d] text-white text-[10px] font-bold uppercase px-3 py-1.5 rounded-sm flex items-center gap-1"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-current" /> Follow-Up
                      </a>
                    </div>
                  </div>
                );
              })}
              {skinAnalyses.length === 0 && (
                <div className="col-span-full py-16 text-center text-gray-500 text-xs">
                  No face scans logged from the homepage yet.
                </div>
              )}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

// custom Tag icon since we don't have it imported or to keep things simple
function TagIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
      <path d="M6 6h.01" />
    </svg>
  );
}
