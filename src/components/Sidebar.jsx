import React, { useState } from 'react';
import { TrendingUp, Users, Map as MapIcon, Filter, Search, DollarSign, Download, PieChart as ChartIcon, List as ListIcon } from 'lucide-react';
import { SECTORS, SALES_REPS } from '../utils/data';
import Analytics from './Analytics';

const Sidebar = ({
    filters,
    setFilters,
    selectedOutlet,
    stats,
    onClearTerritory,
    onExportCSV,
    outlets // Pass full list for analytics
}) => {
    const [activeTab, setActiveTab] = useState('list'); // 'list' or 'analytics'

    return (
        <div className="sidebar">
            <div style={{ padding: '2rem', borderBottom: '1px solid var(--glass-border)' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)' }}>
                    <TrendingUp />
                    Wavah Water
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Sales Distribution Dashboard</p>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                    <button
                        onClick={() => setActiveTab('list')}
                        style={{
                            flex: 1,
                            padding: '0.5rem',
                            borderRadius: '6px',
                            border: 'none',
                            background: activeTab === 'list' ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                            color: activeTab === 'list' ? 'white' : 'var(--text-muted)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            fontSize: '0.8rem'
                        }}
                    >
                        <ListIcon size={14} /> Data
                    </button>
                    <button
                        onClick={() => setActiveTab('analytics')}
                        style={{
                            flex: 1,
                            padding: '0.5rem',
                            borderRadius: '6px',
                            border: 'none',
                            background: activeTab === 'analytics' ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                            color: activeTab === 'analytics' ? 'white' : 'var(--text-muted)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            fontSize: '0.8rem'
                        }}
                    >
                        <ChartIcon size={14} /> Analytics
                    </button>
                </div>
            </div>

            <div style={{ padding: '1.5rem', flexGrow: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                {/* Statistics Panels (Always Visible) */}
                <div className="glass-panel metric-card" style={{ position: 'relative', overflow: 'hidden' }}>
                    {stats.isTerritory && (
                        <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'var(--primary)' }}></div>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 'bold' }}>
                            {stats.isTerritory ? `Territory Potential(${stats.count})` : 'Total Market Potential'}
                        </span>
                        {stats.isTerritory && (
                            <button
                                onClick={onClearTerritory}
                                style={{ fontSize: '0.7rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '4px', padding: '2px 6px', cursor: 'pointer' }}
                            >
                                Reset
                            </button>
                        )}
                    </div>
                    <span className="metric-value">UGX {stats.potential.toLocaleString()}</span>
                </div>

                <div className="glass-panel metric-card">
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Actual Sales (MTD)</span>
                    <span className="metric-value" style={{ color: '#10b981' }}>UGX {stats.actual.toLocaleString()}</span>
                </div>

                {activeTab === 'analytics' ? (
                    <Analytics outlets={outlets} />
                ) : (
                    <>
                        {/* Filters Section */}
                        <div className="glass-panel">
                            <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Filter size={18} /> Filters
                            </h3>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div>
                                    <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sector</label>
                                    <select
                                        value={filters.sector}
                                        onChange={(e) => setFilters({ ...filters, sector: e.target.value })}
                                        style={{ width: '100%', background: 'white', color: 'var(--text-main)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '0.6rem', fontSize: '0.875rem' }}
                                    >
                                        <option value="All">All Sectors</option>
                                        {Object.values(SECTORS).map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>

                                <div>
                                    <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600', marginBottom: '0.25rem', display: 'block' }}>Sales Representative</label>
                                    <select
                                        value={filters.rep}
                                        onChange={(e) => setFilters({ ...filters, rep: e.target.value })}
                                        style={{ width: '100%', background: 'white', color: 'var(--text-main)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '0.6rem', fontSize: '0.875rem' }}
                                    >
                                        <option value="All">All Representatives</option>
                                        {SALES_REPS.map(r => <option key={r.id} value={r.name}>{r.name}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Selected Outlet Details */}
                        {selectedOutlet && (
                            <div className="glass-panel" style={{ borderColor: 'var(--primary)', background: 'rgba(14, 165, 233, 0.05)' }}>
                                <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Outlet Details</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>ID:</span>
                                        <span>{selectedOutlet.id}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>Name:</span>
                                        <span>{selectedOutlet.name}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>Zone:</span>
                                        <span className="badge" style={{ background: 'rgba(255,255,255,0.1)' }}>{selectedOutlet.zone}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>Performance:</span>
                                        <span style={{ color: selectedOutlet.currentSales >= selectedOutlet.monthlyTarget ? '#10b981' : '#f59e0b' }}>
                                            {Math.round((selectedOutlet.currentSales / selectedOutlet.monthlyTarget) * 100)}%
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>

            <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--glass-border)' }}>
                <button
                    onClick={onExportCSV}
                    style={{
                        width: '100%',
                        background: 'var(--primary)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '0.75rem',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem'
                    }}
                >
                    <Download size={16} />
                    Export to CSV
                </button>
            </div>

            <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--glass-border)', fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                Ver 2.0 Beta • Wavah Distribution
            </div>
        </div>
    );
};

export default Sidebar;
