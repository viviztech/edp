"use client";
import { useEffect, useState } from "react";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../../components/ui/table";
import type { components } from "../../../lib/api-contracts";
import type { AuthMessages } from "../../../lib/auth-messages";

export default function Audit({ organization, text, locale = "en" }: { organization: string; text: AuthMessages; locale?: "en" | "ta" }) {
  const [rows, setRows] = useState<components["schemas"]["AuditView"][]>([]);
  const [offset, setOffset] = useState(0);
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    fetch("/api/session/audit/" + organization + "?offset=" + offset, { cache: "no-store" })
      .then(response => { if (!response.ok) throw new Error("load"); return response.json(); })
      .then(data => { if (active) setRows(data); })
      .catch(() => { if (active) setFailed(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [organization, offset, revision]);
  function load(nextOffset: number) { setLoading(true); setFailed(false); setOffset(nextOffset); setRevision(value => value + 1); }
  const labels = locale === "ta" ? { table: "சமீபத்திய செயல்பாடுகள்", action: "செயல்", date: "தேதி மற்றும் நேரம்" } : { table: "Recent activity", action: "Action", date: "Date and time" };
  return <Card className="dashboard-activity"><CardContent aria-busy={loading}>
    {loading ? <p role="status">{text.loading}</p> : failed ? <p role="alert">{text.error}</p> : rows.length === 0 ? <p>{text.noAudit}</p> : <Table aria-label={labels.table}>
      <TableHeader><TableRow><TableHead scope="col">{labels.action}</TableHead><TableHead scope="col">{labels.date}</TableHead></TableRow></TableHeader>
      <TableBody>{rows.map(row => <TableRow key={row.id}><TableCell className="whitespace-normal break-words font-medium">{row.action}</TableCell><TableCell><time dateTime={row.created_at}>{new Date(row.created_at).toLocaleString(locale === "ta" ? "ta-IN" : "en-IN")}</time></TableCell></TableRow>)}</TableBody>
    </Table>}
    <div className="dashboard-activity-actions"><Button variant="outline" size="sm" disabled={loading} onClick={() => load(0)}>{text.refresh}</Button>{offset > 0 && <Button variant="outline" size="sm" disabled={loading} onClick={() => load(Math.max(0, offset - 25))}>{locale === "ta" ? "முந்தைய" : "Previous"}</Button>}<Button variant="outline" size="sm" disabled={loading || rows.length < 25 || offset >= 9975} onClick={() => load(offset + 25)}>{text.next}</Button></div>
  </CardContent></Card>;
}
