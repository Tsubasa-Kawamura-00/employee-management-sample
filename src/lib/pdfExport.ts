import { Employee } from '@/types';
import type { jsPDF as JsPDF } from 'jspdf';

const formatDate = (d: string) => {
  const date = new Date(d);
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
};

const sectionTitle = (doc: JsPDF, title: string, x: number, y: number) => {
  doc.setFillColor(239, 246, 255);
  doc.rect(x, y - 4, 180, 6, 'F');
  doc.setTextColor(30, 64, 175);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text(title, x + 2, y);
  doc.setTextColor(0, 0, 0);
  doc.setFont('helvetica', 'normal');
};

const fieldRow = (doc: JsPDF, label: string, value: string, x: number, y: number, pw: number): number => {
  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  doc.text(label + ':', x + 2, y);
  doc.setTextColor(30, 30, 30);
  const maxWidth = pw - x - 65;
  const lines = doc.splitTextToSize(value, maxWidth);
  doc.text(lines, x + 55, y);
  doc.setDrawColor(230, 230, 230);
  doc.setLineWidth(0.1);
  doc.line(x, y + 1.5, pw - x, y + 1.5);
  return y + 5 * lines.length;
};

export const exportDriverReport = async (employees: Employee[]) => {
  const { jsPDF } = await import('jspdf');

  for (const emp of employees) {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

    // Page width: 210mm, height: 297mm
    const pw = 210;
    const margin = 15;
    let y = margin;

    // Header bar
    doc.setFillColor(30, 64, 175); // blue-800
    doc.rect(0, 0, pw, 20, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('Logi-Compliance Hub', margin, 13);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('Driver Record / ', 100, 13);

    y = 28;

    // Title
    doc.setTextColor(30, 64, 175);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('DRIVER RECORD', margin, y);
    y += 5;
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text(`Output Date: ${new Date('2026-05-13').toLocaleDateString('ja-JP')}`, margin, y);
    y += 8;

    // Separator line
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.3);
    doc.line(margin, y, pw - margin, y);
    y += 6;

    // Section: Basic Info
    sectionTitle(doc, 'BASIC INFORMATION', margin, y);
    y += 6;

    const basicFields: [string, string][] = [
      ['Name', emp.name],
      ['Name (Kana)', emp.nameKana],
      ['Date of Birth', formatDate(emp.birthDate)],
      ['Hire Date', formatDate(emp.hireDate)],
      ['Address', emp.address],
      ['Branch', emp.branch],
    ];

    basicFields.forEach(([label, value]) => {
      y = fieldRow(doc, label, value, margin, y, pw);
    });

    y += 4;

    // Section: License
    sectionTitle(doc, 'LICENSE INFORMATION', margin, y);
    y += 6;

    const licFields: [string, string][] = [
      ['License Number', emp.license.number],
      ['License Type', emp.license.type],
      ['Expiry Date', formatDate(emp.license.expiryDate)],
    ];

    licFields.forEach(([label, value]) => {
      y = fieldRow(doc, label, value, margin, y, pw);
    });

    y += 4;

    // Section: Insurance
    sectionTitle(doc, 'INSURANCE', margin, y);
    y += 6;

    const insFields: [string, string][] = [
      ['Company', emp.insurance.company],
      ['Policy Number', emp.insurance.policyNumber],
      ['Personal Liability', emp.insurance.personalLiability],
      ['Property Liability', emp.insurance.propertyLiability],
      ['Expiry Date', formatDate(emp.insurance.expiryDate)],
    ];

    insFields.forEach(([label, value]) => {
      y = fieldRow(doc, label, value, margin, y, pw);
    });

    y += 4;

    // Section: Aptitude Test
    sectionTitle(doc, 'APTITUDE TEST', margin, y);
    y += 6;

    if (emp.aptitudeTest) {
      const aptFields: [string, string][] = [
        ['Test Date', formatDate(emp.aptitudeTest.testDate)],
        ['Result', emp.aptitudeTest.result],
        ['Note', emp.aptitudeTest.note],
      ];
      aptFields.forEach(([label, value]) => {
        y = fieldRow(doc, label, value, margin, y, pw);
      });
    } else {
      doc.setFontSize(9);
      doc.setTextColor(200, 0, 0);
      doc.text('NOT COMPLETED - Required by law', margin + 2, y);
      y += 5;
    }

    y += 4;

    // Section: Commute Route
    sectionTitle(doc, 'COMMUTE ROUTE', margin, y);
    y += 6;

    y = fieldRow(doc, 'Route', emp.commuteRoute.description, margin, y, pw);
    y = fieldRow(doc, 'Distance', `${emp.commuteRoute.distanceKm} km`, margin, y, pw);

    // Accident records
    if (emp.accidentRecords.length > 0) {
      y += 4;
      sectionTitle(doc, 'ACCIDENT RECORDS', margin, y);
      y += 6;

      emp.accidentRecords.forEach((rec) => {
        y = fieldRow(doc, formatDate(rec.date), `${rec.description} (${rec.penaltyPoints}pts)`, margin, y, pw);
      });
    }

    // Footer
    doc.setTextColor(150, 150, 150);
    doc.setFontSize(7);
    doc.line(margin, 285, pw - margin, 285);
    doc.text('This document is generated by Logi-Compliance Hub for audit purposes.', margin, 290);
    doc.text(`Page 1/1  |  Confidential`, pw - margin - 40, 290);

    doc.save(`driver_record_${emp.name}.pdf`);
  }
};
