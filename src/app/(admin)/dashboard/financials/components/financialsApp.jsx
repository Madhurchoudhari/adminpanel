"use client";
import './dashboard.css'
import { useDashboard } from "@/context/useDashboardContext";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Bar,
} from "recharts";

const FinancialsApp = () => {
  const {
    financeSummary,
    monthlyTrends,
    loanOverview,
    repaymentsSummary,
    customersSummary,
    loading,
    error,
  } = useDashboard();

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  // Colors for charts
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  // Data for Loan Status Pie Chart
  const loanStatusData = [
    { name: "Total Loans", value: parseInt(loanOverview?.total_loans || 0) },
    { name: "Approved", value: parseInt(loanOverview?.approved_loans || 0) },
    { name: "Pending", value: parseInt(loanOverview?.pending_applications || 0) },
    { name: "Rejected", value: parseInt(loanOverview?.rejected_applications || 0) },
  ];

  // Data for Monthly Trends Bar Chart
  const barData = (monthlyTrends?.disbursed || []).map((item, i) => ({
    month: item.month,
    Disbursed: parseFloat(item.total_disbursed),
    Collected: parseFloat(monthlyTrends?.collected[i]?.total_collected || 0),
  }));

  return (
    <div className="space-y-8 p-6">
      <h1 className="text-3xl font-bold mb-6">Financial Dashboard</h1>

{financeSummary && (
  <div className="dashboard-grid dashboard-grid-4">
    <div className="dashboard-card bg-blue">
      <h3>Total Disbursed</h3>
      <p>₹{financeSummary.total_disbursed}</p>
    </div>
    <div className="dashboard-card bg-green">
      <h3>Total Collected</h3>
      <p>₹{financeSummary.total_collected}</p>
    </div>
    <div className="dashboard-card bg-red">
      <h3>Outstanding Balance</h3>
      <p>₹{financeSummary.outstanding_balance}</p>
    </div>
    <div className="dashboard-card bg-yellow">
      <h3>Total Payable</h3>
      <p>₹{financeSummary.total_payable}</p>
    </div>
  </div>
)}
<br />
<br />
<br />
{/* Loan Overview */}
{loanOverview && (
  <div className="section-container">
    <h2 className="section-title">Loan Overview</h2>
    <div className="card-grid five-cols">
      {[
        { label: "Total Loans", value: loanOverview.total_loans, color: "indigo" },
        { label: "Approved Loans", value: loanOverview.approved_loans, color: "green" },
        { label: "Pending Applications", value: loanOverview.pending_applications, color: "yellow" },
        { label: "Rejected Applications", value: loanOverview.rejected_applications, color: "red" },
        { label: "Disbursed Loans", value: loanOverview.disbursed_loans, color: "purple" }
      ].map((item, idx) => (
        <div key={idx} className={`dashboard-card ${item.color}`}>
          <h3 className="card-label">{item.label}</h3>
          <p className="card-value">{item.value}</p>
        </div>
      ))}
    </div>
  </div>
)}



{/* Repayments */}
{repaymentsSummary && (
  <div className="section-container">
    <h2 className="section-title">Repayments</h2>
    <div className="card-grid five-cols">
      {[
        { label: "Upcoming EMIs", value: repaymentsSummary.upcoming_emis, color: "blue" },
        { label: "Collected Today", value: `₹${repaymentsSummary.collected_today}`, color: "green" },
        { label: "Collected This Month", value: `₹${repaymentsSummary.collected_this_month}`, color: "emerald" },
        { label: "Overdue Count", value: repaymentsSummary.overdue_count, color: "orange" },
        { label: "Overdue Amount", value: `₹${repaymentsSummary.overdue_amount}`, color: "red" }
      ].map((item, idx) => (
        <div key={idx} className={`dashboard-card ${item.color}`}>
          <h3 className="card-label">{item.label}</h3>
          <p className="card-value">{item.value}</p>
        </div>
      ))}
    </div>
  </div>
)}



{/* Customers */}
{customersSummary && (
  <div className="section-container">
    <h2 className="section-title">Customers</h2>
    <div className="card-grid four-cols">
      {[
        { label: "Total Customers", value: customersSummary.total_customers, color: "cyan" },
        { label: "New Customers", value: customersSummary.new_customers, color: "lime" },
        { label: "Active Customers", value: customersSummary.active_customers, color: "green" },
        { label: "Inactive Customers", value: customersSummary.inactive_customers, color: "gray" }
      ].map((item, idx) => (
        <div key={idx} className={`dashboard-card ${item.color}`}>
          <h3 className="card-label">{item.label}</h3>
          <p className="card-value">{item.value}</p>
        </div>
      ))}
    </div>
  </div>
)}

<br />
<br />
<br />

      {/* Loan Status Pie Chart - No background */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Loan Status</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={loanStatusData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="#8884d8"
              label
            >
              {loanStatusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
<br />
<br />
<br />
      {/* Monthly Trends Bar Chart - No background */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Monthly Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Disbursed" fill="#8884d8" />
            <Bar dataKey="Collected" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FinancialsApp;