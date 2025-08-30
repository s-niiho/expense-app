"use client";

import { useState } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import './calendar-custom.css';

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [form, setForm] = useState({
    date: "",
    from: "",
    to: "",
    transport: "",
    amount: "",
    note: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleExport = async () => {
    const XLSX = await import("xlsx");
    const { saveAs } = await import("file-saver");

    const worksheet = XLSX.utils.json_to_sheet([form]);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "申請");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const fileName = `交通費申請_${form.date || "未設定"}.xlsx`;
    const data = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(data, fileName);
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setForm({ ...form, date: date.toISOString().split("T")[0] });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <Calendar onClickDay={handleDateSelect}  />

      {selectedDate && (
          <div className="mt-8 max-w-xl mx-auto bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">
            {selectedDate?.toLocaleDateString()} の申請
          </h2>
          <form className="space-y-4">
            <div>
              <label className="block font-medium">出発地</label>
              <input
                type="text"
                name="from"
                value={form.from}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>
            <div>
              <label className="block font-medium">到着地</label>
              <input
                type="text"
                name="to"
                value={form.to}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>
            <div>
              <label className="block font-medium">交通手段</label>
              <select
                name="transport"
                value={form.transport}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              >
                <option value="">選択してください</option>
                <option value="電車">電車</option>
                <option value="バス">バス</option>
                <option value="タクシー">タクシー</option>
                <option value="その他">その他</option>
              </select>
            </div>
            <div>
              <label className="block font-medium">金額（円）</label>
              <input
                type="number"
                name="amount"
                value={form.amount}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>
            <div>
              <label className="block font-medium">備考</label>
              <textarea
                name="note"
                value={form.note}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>
            <button
              type="button"
              onClick={handleExport}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Excel出力
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
