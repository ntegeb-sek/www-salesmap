export const exportToCSV = (outlets, filename = 'wavah_outlets.csv') => {
    const headers = ['ID', 'Name', 'Latitude', 'Longitude', 'Sector', 'Zone', 'Assigned Rep', 'Monthly Target (UGX)', 'Current Sales (UGX)', 'Performance (%)'];

    const rows = outlets.map(outlet => [
        outlet.id,
        outlet.name,
        outlet.gps[0],
        outlet.gps[1],
        outlet.sector,
        outlet.zone,
        outlet.assignedRep,
        outlet.monthlyTarget,
        outlet.currentSales,
        Math.round((outlet.currentSales / outlet.monthlyTarget) * 100)
    ]);

    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};
