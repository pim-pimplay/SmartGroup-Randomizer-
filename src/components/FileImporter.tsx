"use client";

import React from 'react';
import * as XLSX from 'xlsx';
import Papa from 'papaparse';
import { FileUp, Info } from 'lucide-react';
import { useForestStore } from '@/src/store/useForestStore';

export default function FileImporter() {
  const { setStudentInput } = useForestStore();

  const processFile = (file: File) => {
    const reader = new FileReader();

    if (file.name.endsWith('.csv')) {
      // จัดการไฟล์ CSV
      Papa.parse(file, {
        complete: (results) => {
          const names = results.data
            .flat()
            .map((val: any) => String(val).trim())
            .filter(val => val !== '' && val !== 'undefined');
          setStudentInput(names.join('\n'));
        },
        header: false
      });
    } else {
      // จัดการไฟล์ Excel (.xlsx, .xls)
      reader.onload = (e) => {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        
        const names = jsonData
          .flat()
          .map((val: any) => String(val).trim())
          .filter(val => val !== '' && val !== 'undefined');
        
        setStudentInput(names.join('\n'));
      };
      reader.readAsArrayBuffer(file);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div className="mt-4 p-4 border-2 border-dashed border-[#a3b18a]/30 rounded-2xl bg-[#0f1d11]/50 hover:bg-[#0f1d11] transition-colors group relative">
      <input 
        type="file" 
        accept=".xlsx, .xls, .csv" 
        onChange={onFileChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
      />
      <div className="flex flex-col items-center justify-center py-2 text-center pointer-events-none">
        <FileUp className="w-8 h-8 text-[#a3b18a] mb-2 group-hover:scale-110 transition-transform" />
        <p className="text-sm font-medium text-[#fdfbf7]">
          คลิกหรือลากไฟล์ Excel / CSV มาวางที่นี่
        </p>
        <p className="text-[10px] text-[#a3b18a] mt-1 opacity-70">
          (ระบบจะดึงรายชื่อจากไฟล์เข้าสู่รายการทันที)
        </p>
      </div>
      
      <div className="mt-3 flex items-start gap-2 bg-[#3d2b1f]/40 p-2 rounded-lg pointer-events-none">
        <Info className="w-3 h-3 text-[#a3b18a] mt-0.5" />
        <p className="text-[10px] text-[#fdfbf7]/60 leading-tight">
          แนะนำ: ไฟล์ควรมีรายชื่อนักศึกษาอยู่ในคอลัมน์แรกเพื่อความแม่นยำที่สุดครับ
        </p>
      </div>
    </div>
  );
}
