import React from 'react'
import UploadCSV from './components/UploadCSV'

export default function App(){
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Finance Dashboard</h1>
      <UploadCSV />
    </div>
  )
}
