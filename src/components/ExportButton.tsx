"use client";

import React from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { FileOutput } from 'lucide-react';

interface ExportButtonProps {
  targetId: string;
  courseName: string;
  instructor: string;
}

export default function ExportButton({ targetId, courseName, instructor }: ExportButtonProps) {
  const [isGenerating, setIsGenerating] = React.useState(false);

  const handleDownloadPDF = async () => {
    const element = document.getElementById(targetId);
    if (!element) return;

    setIsGenerating(true);
    try {
      // จับภาพส่วนของผลลัพธ์
      const canvas = await html2canvas(element, {
        scale: 2, // เพิ่มความชัด
        useCORS: true,
        backgroundColor: "#fdfbf7" // สีพื้นหลังตามธีม Cozy
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4'
      });

      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      // เพิ่มหัวกระดาษใน PDF
      pdf.setFontSize(16);
      pdf.setTextColor(61, 43, 31); // สีน้ำตาลเข้ม
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`รายชื่อกลุ่ม_${courseName || 'SmartGroup'}.pdf`);
    } catch (error) {
      console.error("PDF Error:", error);
      // Using console.error instead of alert as per system instructions
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <button
      onClick={handleDownloadPDF}
      disabled={isGenerating}
      className={`
        flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all
        ${isGenerating 
          ? 'bg-gray-400 cursor-not-allowed' 
          : 'bg-[#588157] hover:bg-[#3a5a40] text-white shadow-lg active:scale-95'}
      `}
    >
      {isGenerating ? (
        <span className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          กำลังเตรียมไฟล์...
        </span>
      ) : (
        <>
          <FileOutput className="w-5 h-5" />
          บันทึกเป็น PDF (ภาษาไทย)
        </>
      )}
    </button>
  );
}
