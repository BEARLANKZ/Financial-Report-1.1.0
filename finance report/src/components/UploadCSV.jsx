import React from 'react'

export default function UploadCSV(){
  return (
    <div className="p-4 border rounded-lg shadow">
      <input type="file" accept=".csv" className="mb-3"/>
      <p className="text-gray-600">Upload CSV untuk melihat laporan keuangan.</p>
    </div>
  )
}
