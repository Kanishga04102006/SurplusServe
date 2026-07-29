import React, { useState, useEffect } from 'react';
import { FiDownload, FiBarChart2, FiPieChart, FiTrendingUp } from 'react-icons/fi';
import api from '../../services/api';
import Spinner from '../../components/ui/Spinner';
import Button from '../../components/ui/Button';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import { toast } from 'react-toastify';

const ReportsPage = () => {
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('30'); // days

  useEffect(() => {
    fetchReport();
  }, [dateRange]);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/reports/impact?days=${dateRange}`);
      setReportData(res.data.data);
    } catch (err) {
      toast.error('Failed to generate report');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    // Generate basic CSV
    if (!reportData) return;
    
    const { totals, trends } = reportData;
    
    let csv = 'SurplusServe Impact Report\n\n';
    csv += 'Summary\n';
    csv += `Total Meals Distributed,${totals.totalMeals}\n`;
    csv += `CO2 Offset (kg),${totals.co2Offset}\n`;
    csv += `Total Pickups,${totals.totalPickups}\n\n`;
    
    csv += 'Daily Trends\n';
    csv += 'Date,Meals,Pickups\n';
    trends.forEach(t => {
      csv += `${t._id},${t.meals},${t.count}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `surplus-serve-report-${dateRange}d.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="reports-page animate-fade-in" style={{ paddingBottom: 'var(--space-8)' }}>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <Breadcrumb />
          <h1 className="page-header__title" style={{ marginTop: '8px' }}>Impact Reports</h1>
          <p className="page-header__subtitle">Analyze food distribution and environmental impact</p>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <select 
            className="form-control" 
            style={{ width: '150px' }}
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="7">Last 7 Days</option>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
            <option value="365">Last Year</option>
          </select>
          <Button icon={<FiDownload />} onClick={handleDownload} disabled={loading || !reportData}>Download Report</Button>
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '64px' }}><Spinner size="xl" /></div>
      ) : reportData ? (
        <>
          <div className="stat-cards">
            <div className="stat-card">
              <div className="stat-card__icon text-primary"><FiTrendingUp /></div>
              <div className="stat-card__content">
                <div className="stat-card__label">Meals Distributed</div>
                <div className="stat-card__value">{reportData.totals.totalMeals.toLocaleString()}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-card__icon text-success"><FiBarChart2 /></div>
              <div className="stat-card__content">
                <div className="stat-card__label">CO2 Offset (kg)</div>
                <div className="stat-card__value">{reportData.totals.co2Offset.toLocaleString()}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-card__icon text-accent"><FiPieChart /></div>
              <div className="stat-card__content">
                <div className="stat-card__label">Completed Pickups</div>
                <div className="stat-card__value">{reportData.totals.totalPickups.toLocaleString()}</div>
              </div>
            </div>
          </div>
          
          <div className="card" style={{ marginTop: '24px' }}>
            <h3 className="text-section" style={{ marginBottom: '16px' }}>Trends Preview (Tabular)</h3>
            <p className="text-meta text-muted" style={{ marginBottom: '16px' }}>
              Note: A real-world application would render these as D3/Chart.js graphs.
            </p>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Meals Saved</th>
                    <th>Pickups Completed</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.trends.map(t => (
                    <tr key={t._id}>
                      <td>{t._id}</td>
                      <td>{t.meals}</td>
                      <td>{t.count}</td>
                    </tr>
                  ))}
                  {reportData.trends.length === 0 && (
                    <tr><td colSpan={3} style={{ textAlign: 'center' }}>No data for this period</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <div className="empty-state">
          <FiBarChart2 size={48} className="text-muted" />
          <p>Unable to load report data.</p>
        </div>
      )}
    </div>
  );
};

export default ReportsPage;
