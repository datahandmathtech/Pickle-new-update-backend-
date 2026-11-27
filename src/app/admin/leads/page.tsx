"use client";

import React, { useState } from "react";
import type { LeadStage, StoredLead } from "@/lib/leadStore";

const STAGES: LeadStage[] = [
  "New",
  "Contacted",
  "Catalogue/Samples Shared",
  "Commercial Discussion",
  "Won",
  "Lost",
];

export default function AdminLeadsPage() {
  const [token, setToken] = useState("");
  const [leads, setLeads] = useState<StoredLead[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const loadLeads = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/enquiries", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Unauthorized — check LEAD_ADMIN_SECRET env variable.");
        setLeads([]);
      } else {
        setLeads(data.leads || []);
      }
    } catch {
      setError("Failed to fetch leads.");
    } finally {
      setLoading(false);
    }
  };

  const updateStage = async (leadId: string, stage: LeadStage) => {
    const res = await fetch("/api/enquiries", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ leadId, stage }),
    });
    if (res.ok) {
      setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, stage } : l)));
    }
  };

  const exportCsv = () => {
    const headers = [
      "ID",
      "CreatedAt",
      "Stage",
      "HotelOrGroup",
      "ContactName",
      "Designation",
      "Email",
      "Mobile",
      "City",
      "Categories",
      "SKUs",
      "MonthlyEst",
    ];
    const rows = leads.map((l) => [
      l.id,
      l.createdAt,
      l.stage,
      l.hotelOrGroupName,
      l.contactName,
      l.designation,
      l.officialEmail,
      l.contactMobile,
      l.cityDestination,
      l.interestedCategories.join("; "),
      l.interestedSkus.join("; "),
      `${l.monthlyRequirement} (${l.requirementUnit})`,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `indras-delicacy-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-[70vh] bg-[#FFF1D6] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-[1260px]">
        <h1 className="font-display text-3xl font-bold text-[#351912]">
          Hospitality Lead Pipeline (Admin)
        </h1>
        <p className="mt-1 text-xs font-semibold text-[#5E382E]">
          Protected by <code>LEAD_ADMIN_SECRET</code>. Not indexed for search engines.
        </p>

        <form onSubmit={loadLeads} className="mt-6 flex flex-wrap gap-3">
          <input
            type="password"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Enter LEAD_ADMIN_SECRET"
            className="min-h-11 w-72 border-2 border-[#351912] bg-white px-3.5 text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="min-h-11 cursor-pointer border-2 border-[#351912] bg-[#F5B51B] px-5 text-xs font-extrabold uppercase"
          >
            {loading ? "Loading..." : "Load Enquiries"}
          </button>
          {leads.length > 0 ? (
            <button
              type="button"
              onClick={exportCsv}
              className="min-h-11 cursor-pointer border-2 border-[#351912] bg-[#B52218] px-5 text-xs font-extrabold text-[#FFF1D6] uppercase"
            >
              Export CSV ({leads.length})
            </button>
          ) : null}
        </form>

        {error ? <p className="mt-4 text-sm font-bold text-[#9B0910]">{error}</p> : null}

        {leads.length > 0 ? (
          <div className="mt-6 overflow-x-auto border-2 border-[#351912] bg-white">
            <table className="w-full text-left text-xs">
              <thead className="border-b-2 border-[#351912] bg-[#F5B51B]">
                <tr>
                  <th className="p-3">ID / Date</th>
                  <th className="p-3">Hotel / Group</th>
                  <th className="p-3">Contact</th>
                  <th className="p-3">Categories &amp; SKUs</th>
                  <th className="p-3">Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#351912]/20">
                {leads.map((l) => (
                  <tr key={l.id}>
                    <td className="p-3 font-mono">
                      <strong>{l.id}</strong>
                      <div className="text-[10px] text-[#5E382E]">{l.createdAt.slice(0, 10)}</div>
                    </td>
                    <td className="p-3">
                      <strong>{l.hotelOrGroupName}</strong>
                      <div>{l.cityDestination}</div>
                    </td>
                    <td className="p-3">
                      {l.contactName} ({l.designation})
                      <div>{l.officialEmail}</div>
                      <div>{l.contactMobile}</div>
                    </td>
                    <td className="p-3">
                      <div>{l.interestedCategories.join(", ")}</div>
                      {l.interestedSkus.length > 0 ? (
                        <div className="text-[11px] text-[#B52218]">
                          SKUs: {l.interestedSkus.join(", ")}
                        </div>
                      ) : null}
                    </td>
                    <td className="p-3">
                      <select
                        value={l.stage}
                        onChange={(e) => updateStage(l.id, e.target.value as LeadStage)}
                        className="border border-[#351912] bg-[#FFF1D6] p-1.5 text-xs font-bold"
                      >
                        {STAGES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>
    </div>
  );
}
