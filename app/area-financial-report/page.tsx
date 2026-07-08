"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { getAuthHeaders } from "@/lib/authClient";

interface FinancialReport {
  id: string;
  serialNumber: string;
  memberName: string;
  areaCommand: string;
  unitCommand: string;
  monthlyDues: number;
  amountPaid: number;
  balance: number;
  debt: number;
  month: string;
  year: number;
  recordedBy: string;
  createdAt: string;
  user?: {
    membershipId: string;
  };
}

interface AreaSummary {
  areaCommand: string;
  totalMembers: number;
  totalDues: number;
  totalPaid: number;
  totalBalance: number;
  totalDebt: number;
  reports: FinancialReport[];
}

export default function AreaFinancialReport() {
  const [financialReports, setFinancialReports] = useState<FinancialReport[]>([]);
  const [selectedArea, setSelectedArea] = useState<string>("ALL");
  const [selectedMonth, setSelectedMonth] = useState<string>("ALL");
  const [selectedYear, setSelectedYear] = useState<string>(new Date().getFullYear().toString());
  const [loading, setLoading] = useState(true);

  const areaCommands = [
    'AFIJIO', 'AKINYELE', 'ATIBA', 'ATISBO', 'EGBEDA', 'IBADAN NORTH',
    'IBADAN NORTH EAST', 'IBADAN NORTH WEST', 'IBADAN SOUTH EAST',
    'IBADAN SOUTH WEST', 'IBARAPA CENTRAL', 'IBARAPA EAST', 'IBARAPA NORTH',
    'IDO', 'IREPO', 'ISEYIN', 'ITESIWAJU', 'IWAJOWA', 'KAJOLA', 'LAGELU',
    'OGBOMOSHO NORTH', 'OGBOMOSHO SOUTH', 'OGO-OLUWA', 'OLORUNSOGO',
    'OLUYOLE', 'ONA-ARA', 'ORELOPE', 'ORI-IRE', 'OYO EAST', 'OYO WEST',
    'SAKI EAST', 'SAKI WEST', 'SURULERE'
  ];

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  useEffect(() => {
    fetchFinancialReports();
  }, []);

  const fetchFinancialReports = async () => {
    try {
      const response = await fetch('/api/financial-reports', { headers: getAuthHeaders() });
      const data = await response.json();
      setFinancialReports(data);
    } catch (error) {
      console.error('Error fetching financial reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const getAreaSummaries = (): AreaSummary[] => {
    const summaries: { [key: string]: AreaSummary } = {};

    financialReports
      .filter(report => {
        const matchesArea = selectedArea === "ALL" || report.areaCommand === selectedArea;
        const matchesMonth = selectedMonth === "ALL" || report.month === selectedMonth;
        const matchesYear = report.year.toString() === selectedYear;
        return matchesArea && matchesMonth && matchesYear;
      })
      .forEach(report => {
        if (!summaries[report.areaCommand]) {
          summaries[report.areaCommand] = {
            areaCommand: report.areaCommand,
            totalMembers: 0,
            totalDues: 0,
            totalPaid: 0,
            totalBalance: 0,
            totalDebt: 0,
            reports: []
          };
        }

        summaries[report.areaCommand].totalMembers += 1;
        summaries[report.areaCommand].totalDues += report.monthlyDues;
        summaries[report.areaCommand].totalPaid += report.amountPaid;
        summaries[report.areaCommand].totalBalance += report.balance;
        summaries[report.areaCommand].totalDebt += report.debt;
        summaries[report.areaCommand].reports.push(report);
      });

    return Object.values(summaries).sort((a, b) => a.areaCommand.localeCompare(b.areaCommand));
  };

  const areaSummaries = getAreaSummaries();

  const grandTotals = areaSummaries.reduce(
    (acc, summary) => ({
      totalDues: acc.totalDues + summary.totalDues,
      totalPaid: acc.totalPaid + summary.totalPaid,
      totalBalance: acc.totalBalance + summary.totalBalance,
      totalDebt: acc.totalDebt + summary.totalDebt,
      totalMembers: acc.totalMembers + summary.totalMembers
    }),
    { totalDues: 0, totalPaid: 0, totalBalance: 0, totalDebt: 0, totalMembers: 0 }
  );

  return (
    <div className="bg-white min-h-screen">
      <div className="logo">
        <h3 className="text-2xl md:text-3xl">OYO STATE COMMAND</h3>
      </div>


      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-4">
            <BackButton />
          </div>
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white mb-8 shadow-xl">
            <h1 className="text-4xl font-bold mb-2">Area Command Financial Reports</h1>
            <p className="text-blue-100">View financial reports organized by area command</p>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border-2 border-blue-100">
            <h2 className="text-xl font-bold text-blue-900 mb-4">Filters</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Area Command
                </label>
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                >
                  <option value="ALL">All Area Commands</option>
                  {areaCommands.map(area => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Month
                </label>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                >
                  <option value="ALL">All Months</option>
                  {months.map(month => (
                    <option key={month} value={month}>{month}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Year
                </label>
                <input
                  type="number"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  min="2020"
                  max="2100"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Grand Totals */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-blue-100">
              <p className="text-sm text-gray-600 font-semibold">Total Members</p>
              <p className="text-3xl font-bold text-blue-900 mt-2">{grandTotals.totalMembers}</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-purple-100">
              <p className="text-sm text-gray-600 font-semibold">Total Dues</p>
              <p className="text-3xl font-bold text-purple-900 mt-2">₦{grandTotals.totalDues.toLocaleString()}</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-green-100">
              <p className="text-sm text-gray-600 font-semibold">Total Paid</p>
              <p className="text-3xl font-bold text-green-900 mt-2">₦{grandTotals.totalPaid.toLocaleString()}</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-orange-100">
              <p className="text-sm text-gray-600 font-semibold">Total Balance</p>
              <p className="text-3xl font-bold text-orange-900 mt-2">₦{grandTotals.totalBalance.toLocaleString()}</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-red-100">
              <p className="text-sm text-gray-600 font-semibold">Total Debt</p>
              <p className="text-3xl font-bold text-red-900 mt-2">₦{grandTotals.totalDebt.toLocaleString()}</p>
            </div>
          </div>

          {/* Area Command Summaries */}
          {loading ? (
            <div className="text-center py-12">
              <i className='bx bx-loader-alt bx-spin text-5xl text-blue-600 mb-4'></i>
              <p className="text-gray-600">Loading financial reports...</p>
            </div>
          ) : areaSummaries.length === 0 ? (
            <div className="bg-gray-50 border-2 border-dashed border-gray-300 p-12 rounded-lg text-center">
              <i className='bx bx-file-blank text-6xl text-gray-400 mb-4'></i>
              <p className="text-gray-600 text-lg font-semibold mb-2">No financial reports found</p>
              <p className="text-gray-500 text-sm">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="space-y-6">
              {areaSummaries.map((summary) => (
                <div key={summary.areaCommand} className="bg-white rounded-2xl shadow-xl border-2 border-blue-100 overflow-hidden">
                  {/* Area Command Header */}
                  <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                    <h2 className="text-2xl font-bold mb-4">{summary.areaCommand} AREA COMMAND</h2>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      <div>
                        <p className="text-sm text-blue-100">Members</p>
                        <p className="text-xl font-bold">{summary.totalMembers}</p>
                      </div>
                      <div>
                        <p className="text-sm text-blue-100">Total Dues</p>
                        <p className="text-xl font-bold">₦{summary.totalDues.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-blue-100">Paid</p>
                        <p className="text-xl font-bold text-green-300">₦{summary.totalPaid.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-blue-100">Balance</p>
                        <p className="text-xl font-bold text-orange-300">₦{summary.totalBalance.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-blue-100">Debt</p>
                        <p className="text-xl font-bold text-red-300">₦{summary.totalDebt.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>

                  {/* Detailed Reports Table */}
                  <div className="p-6">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Member</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Unit</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Month/Year</th>
                            <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Dues</th>
                            <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Paid</th>
                            <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Balance</th>
                            <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Debt</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {summary.reports.map((report) => (
                            <tr key={report.id} className="hover:bg-gray-50">
                              <td className="px-4 py-3">
                                <p className="font-medium text-gray-900">{report.memberName}</p>
                                {report.user?.membershipId && (
                                  <p className="text-xs text-gray-500">{report.user.membershipId}</p>
                                )}
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-600">{report.unitCommand}</td>
                              <td className="px-4 py-3 text-sm text-gray-600">{report.month} {report.year}</td>
                              <td className="px-4 py-3 text-right font-semibold text-gray-900">₦{report.monthlyDues.toLocaleString()}</td>
                              <td className="px-4 py-3 text-right font-semibold text-green-600">₦{report.amountPaid.toLocaleString()}</td>
                              <td className="px-4 py-3 text-right font-semibold text-orange-600">₦{report.balance.toLocaleString()}</td>
                              <td className="px-4 py-3 text-right font-semibold text-red-600">₦{report.debt.toLocaleString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Back Button */}
          <div className="mt-8 flex gap-4">
            <Link
              href="/admin"
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg"
            >
              ← Back to Admin
            </Link>
            <Link
              href="/financial-report"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg"
            >
              <i className='bx bx-plus mr-2'></i>New Report
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
