import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { COLOR_MAP, SECTORS } from '../utils/data';

const Analytics = ({ outlets }) => {

    const sectorData = useMemo(() => {
        const data = {};
        outlets.forEach(o => {
            if (!data[o.sector]) data[o.sector] = { name: o.sector, value: 0 };
            data[o.sector].value += o.currentSales;
        });
        return Object.values(data);
    }, [outlets]);

    const performanceData = useMemo(() => {
        // Top 5 performing outlets by % achievement
        return [...outlets]
            .sort((a, b) => (b.currentSales / b.monthlyTarget) - (a.currentSales / a.monthlyTarget))
            .slice(0, 5)
            .map(o => ({
                name: o.name.split('-')[0].trim(), // Shorten name
                sales: o.currentSales,
                target: o.monthlyTarget
            }));
    }, [outlets]);

    return (
        <div className="analytics-container" style={{ padding: '0 1rem' }}>
            <div className="chart-section" style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Sales Distribution by Sector</h3>
                <div style={{ height: '200px', width: '100%' }}>
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie
                                data={sectorData}
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {sectorData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLOR_MAP[entry.name] || '#ccc'} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value) => `UGX ${value.toLocaleString()}`} />
                            <Legend iconSize={8} wrapperStyle={{ fontSize: '10px' }} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="chart-section">
                <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Top 5 Outlets (Sales vs Target)</h3>
                <div style={{ height: '200px', width: '100%' }}>
                    <ResponsiveContainer>
                        <BarChart data={performanceData}>
                            <XAxis dataKey="name" fontSize={10} tickLine={false} />
                            <YAxis fontSize={10} tickFormatter={(v) => `${v / 1000000}M`} />
                            <Tooltip formatter={(value) => `UGX ${value.toLocaleString()}`} />
                            <Bar dataKey="sales" fill="#10b981" radius={[4, 4, 0, 0]} name="Actual" />
                            <Bar dataKey="target" fill="#1e293b" radius={[4, 4, 0, 0]} name="Target" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
