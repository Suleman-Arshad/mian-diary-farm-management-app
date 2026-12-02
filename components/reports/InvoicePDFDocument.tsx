import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  Image,
  StyleSheet,
} from "@react-pdf/renderer";
import { MonthlyBillSummary } from "@/types/database";
import { getMonthlyBillFileName } from "@/lib/utils";
import { getDailySaleRate } from "@/lib/dailySaleRate";

const styles = StyleSheet.create({
  page: {
    paddingTop: 18,
    paddingHorizontal: 22,
    paddingBottom: 46,
    fontSize: 8,
    fontFamily: "Helvetica",
    color: "#1e293b",
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1.5,
    borderBottomColor: "#0284c7",
    paddingBottom: 8,
    marginBottom: 8,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 42,
    height: 42,
    marginRight: 8,
    borderRadius: 21,
  },
  titleContainer: {
    flexDirection: "column",
  },
  brandName: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#0369a1",
  },
  brandSub: {
    fontSize: 7.5,
    color: "#64748b",
    marginTop: 1.5,
  },
  invoiceMeta: {
    flexDirection: "column",
    alignItems: "flex-end",
  },
  invoiceTitle: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#0f172a",
  },
  invoiceDate: {
    fontSize: 7.5,
    color: "#64748b",
    marginTop: 1.5,
  },
  customerBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f8fafc",
    padding: 7,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 8,
  },
  custCol: {
    flexDirection: "column",
  },
  custLabel: {
    fontSize: 7,
    fontWeight: "bold",
    color: "#64748b",
    textTransform: "uppercase",
  },
  custValue: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#0f172a",
    marginTop: 1.5,
  },
  custSub: {
    fontSize: 7.5,
    color: "#475569",
    marginTop: 1.5,
  },
  twoColGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 8,
  },
  halfTable: {
    width: "49.2%",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 4,
    overflow: "hidden",
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f1f5f9",
    borderBottomWidth: 1,
    borderBottomColor: "#cbd5e1",
    paddingVertical: 3.5,
    paddingHorizontal: 5,
    fontWeight: "bold",
    fontSize: 7,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
    paddingVertical: 2.2,
    paddingHorizontal: 5,
    fontSize: 7,
  },
  colDate: { width: "28%" },
  colStatus: { width: "24%" },
  colQty: { width: "16%", textAlign: "right" },
  colRate: { width: "15%", textAlign: "right" },
  colTotal: { width: "17%", textAlign: "right" },
  summaryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginTop: 4,
  },
  summaryBox: {
    width: "66%",
    padding: 7,
    backgroundColor: "#f0f9ff",
    borderWidth: 1,
    borderColor: "#bae6fd",
    borderRadius: 4,
  },
  arrearsBox: {
    width: "32%",
    padding: 7,
    backgroundColor: "#fffbeb",
    borderWidth: 1,
    borderColor: "#fde68a",
    borderRadius: 4,
    justifyContent: "space-between",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 1.5,
  },
  summaryLabel: {
    fontSize: 7.5,
    color: "#475569",
  },
  summaryHeading: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#075985",
    marginBottom: 2.5,
  },
  arrearsLabel: {
    fontSize: 7.5,
    fontWeight: "bold",
    color: "#854d0e",
  },
  summaryVal: {
    fontSize: 7.5,
    fontWeight: "bold",
    color: "#0f172a",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#cbd5e1",
    paddingTop: 3.5,
    marginTop: 3,
  },
  totalLabel: {
    fontSize: 8.5,
    fontWeight: "bold",
    color: "#0369a1",
  },
  totalVal: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#b91c1c",
  },
  footer: {
    position: "absolute",
    bottom: 14,
    left: 22,
    right: 22,
    textAlign: "center",
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 5,
    fontSize: 6.8,
    color: "#94a3b8",
  },
});

export function InvoicePDFDocument({ bill }: { bill: MonthlyBillSummary }) {
  const {
    customer,
    monthName,
    previousBalance,
    deliveries,
    totalQtyKg,
    totalMilkCost,
    totalPayments,
    currentMonthBalance,
  } = bill;

  const midIndex = Math.ceil(deliveries.length / 2);
  const leftDeliveries = deliveries.slice(0, midIndex);
  const rightDeliveries = deliveries.slice(midIndex);

  const renderDeliveryRows = (items: typeof deliveries) =>
    items.map((d) => (
      <View key={d.id} style={styles.tableRow} wrap={false}>
        <Text style={styles.colDate}>{d.entry_date.slice(5)}</Text>
        <Text style={styles.colStatus}>
          {d.is_nagha ? "Nagha" : "Delivered"}
        </Text>
        <Text style={styles.colQty}>
          {d.is_nagha ? "0.0" : Number(d.qty_kg).toFixed(1)}
        </Text>
        <Text style={styles.colRate}>
          {getDailySaleRate(d, customer.fixed_rate_per_kg)}
        </Text>
        <Text style={styles.colTotal}>
          {Number(d.total_amount).toFixed(0)}
        </Text>
      </View>
    ));

  return (
    <Document title={getMonthlyBillFileName(customer.name, bill.month)}>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image src="/monogram.jpeg" style={styles.logo} />
            <View style={styles.titleContainer}>
              <Text style={styles.brandName}>Mian Dairy Farm</Text>
              <Text style={styles.brandSub}>
                Fresh Farm Milk Daily Supply & Distribution
              </Text>
              <Text style={styles.brandSub}>Helpline / Support: 0300-7609043</Text>
            </View>
          </View>

          <View style={styles.invoiceMeta}>
            <Text style={styles.invoiceTitle}>MONTHLY MILK BILL</Text>
            <Text style={styles.invoiceDate}>Billing Month: {monthName}</Text>
            <Text style={styles.invoiceDate}>
              Issued: {new Date().toLocaleDateString("en-PK")}
            </Text>
          </View>
        </View>

        {/* Customer Info */}
        <View style={styles.customerBox}>
          <View style={styles.custCol}>
            <Text style={styles.custLabel}>Customer Details</Text>
            <Text style={styles.custValue}>{customer.name}</Text>
            {customer.phone ? (
              <Text style={styles.custSub}>Phone: {customer.phone}</Text>
            ) : null}
            {customer.address ? (
              <Text style={styles.custSub}>Address: {customer.address}</Text>
            ) : null}
          </View>
          <View style={[styles.custCol, { alignItems: "flex-end" }]}>
            <Text style={styles.custLabel}>Standard Delivery Rate</Text>
            <Text style={styles.custValue}>
              Rs. {customer.fixed_rate_per_kg} / KG
            </Text>
            <Text style={styles.custSub}>Payment Mode: Cash / Online</Text>
          </View>
        </View>

        {/* Two-Column Delivery Log */}
        <Text style={[styles.custLabel, { marginBottom: 3 }]}>
          Itemized Daily Delivery Log ({deliveries.length} Days)
        </Text>
        {deliveries.length === 0 ? (
          <View style={[styles.halfTable, { width: "100%", marginBottom: 8 }]}>
            <View style={styles.tableRow}>
              <Text style={{ width: "100%", textAlign: "center", color: "#64748b" }}>
                No deliveries recorded during this month.
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.twoColGrid}>
            <View style={styles.halfTable}>
              <View style={styles.tableHeader}>
                <Text style={styles.colDate}>Date</Text>
                <Text style={styles.colStatus}>Status</Text>
                <Text style={styles.colQty}>KG</Text>
                <Text style={styles.colRate}>Rate</Text>
                <Text style={styles.colTotal}>Total</Text>
              </View>
              {renderDeliveryRows(leftDeliveries)}
            </View>

            <View style={styles.halfTable}>
              <View style={styles.tableHeader}>
                <Text style={styles.colDate}>Date</Text>
                <Text style={styles.colStatus}>Status</Text>
                <Text style={styles.colQty}>KG</Text>
                <Text style={styles.colRate}>Rate</Text>
                <Text style={styles.colTotal}>Total</Text>
              </View>
              {renderDeliveryRows(rightDeliveries)}
            </View>
          </View>
        )}

        {/* Single-Page Summary & Arrears */}
        <View style={styles.summaryContainer} wrap={false}>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryHeading}>
              Current Month Bill Summary — {monthName}
            </Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Milk Supplied:</Text>
              <Text style={styles.summaryVal}>{totalQtyKg.toFixed(2)} KG</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>This Month Milk Charges:</Text>
              <Text style={styles.summaryVal}>
                Rs. {totalMilkCost.toLocaleString()}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Current Month Paid:</Text>
              <Text style={[styles.summaryVal, { color: "#15803d" }]}>
                - Rs. {totalPayments.toLocaleString()}
              </Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>
                NET PAYABLE FOR {monthName.toUpperCase()}:
              </Text>
              <Text style={styles.totalVal}>
                Rs. {currentMonthBalance.toLocaleString()}
              </Text>
            </View>
          </View>

          <View style={styles.arrearsBox}>
            <Text style={styles.arrearsLabel}>
              Previous Pending Balance (Not Included Above)
            </Text>
            <Text style={[styles.totalVal, { color: "#854d0e", fontSize: 11 }]}>
              Rs. {previousBalance.toLocaleString()}
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer} fixed>
          <Text>
            Please settle your milk bill by the 5th of the month. We accept Cash,
            EasyPaisa, JazzCash, or Bank Transfer.
          </Text>
          <Text style={{ marginTop: 1.5 }}>
            Thank you for trusting Mian Dairy Farm. Cleanliness & Pure Quality
            Guaranteed.
          </Text>
        </View>
      </Page>
    </Document>
  );
}