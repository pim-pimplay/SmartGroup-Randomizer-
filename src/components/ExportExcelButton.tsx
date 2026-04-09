"use client";

import React from 'react';
import * as XLSX from 'xlsx';
import { FileSpreadsheet } from 'lucide-react';

interface ExportExcelProps {
  groups: string[][];
  courseName: string;
}

export default function ExportExcelButton({ groups, courseName }: ExportExcelProps) {
  const exportToExcel = () => {
    if (groups.length === 0) return;

    // 1. เตรียมข้อมูล: แปลง Array ของกลุ่มให้เป็นรูปแบบตาราง
    // หาจำนวนคนที่เยอะที่สุดในกลุ่มใดกลุ่มหนึ่งเพื่อกำหนดจำนวนแถว
    const maxRows = Math.max(...groups.map(g => g.length));
    const excelData = [];

    // สร้าง Header: กลุ่มที่ 1, กลุ่มที่ 2, ...
    const header = groups.map((_, index) => `กลุ่มที่ ${index + 1}`);
    excelData.push(header);

    // สร้างข้อมูลรายชื่อนักศึกษาในแต่ละแถว
    for (let i = 0; i < maxRows; i++) {
      const row = groups.map(group => group[i] || ""); // ถ้ากลุ่มไหนคนน้อยกว่า ให้เป็นค่าว่าง
      excelData.push(row);
    }

    // 2. สร้าง Workbook และ Worksheet
    const worksheet = XLSX.utils.aoa_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "รายชื่อกลุ่ม");

    // 3. ปรับความกว้างคอลัมน์ให้พอดีกับชื่อ
    worksheet['!cols'] = groups.map(() => ({ wch: 25 }));

    // 4. บันทึกไฟล์
    const fileName = `รายชื่อกลุ่ม_${courseName || 'SmartGroup'}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  };

  return (
    <button
      onClick={exportToExcel}
      className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold bg-[#a3b18a] hover:bg-[#ccd5ae] text-[#142616] shadow-lg transition-all active:scale-95"
    >
      <FileSpreadsheet className="w-5 h-5" />
      บันทึกเป็น Excel
    </button>
  );
}
