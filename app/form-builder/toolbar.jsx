'use client'
import React from 'react'


export default function Toolbar({ onAdd }) {
return (
<aside className="w-64 p-4 border rounded-lg bg-white shadow-sm">
<h3 className="font-semibold mb-3">Add Field</h3>
<div className="flex flex-col gap-2">
<button className="btn" onClick={() => onAdd('text')}>Text</button>
<button className="btn" onClick={() => onAdd('textarea')}>Textarea</button>
<button className="btn" onClick={() => onAdd('checkbox')}>Checkbox Group</button>
<button className="btn" onClick={() => onAdd('radio')}>Radio Group</button>
<button className="btn" onClick={() => onAdd('select')}>Select Dropdown</button>
<button className="btn bg-purple-600 text-white" onClick={() => onAdd('page-break')}>Page Break</button>
</div>


<div className="mt-6">
<h4 className="font-medium">Save</h4>
<p className="text-sm text-gray-500">Saves form JSON to API route.</p>
</div>
</aside>
)
}