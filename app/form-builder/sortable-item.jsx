'use client'
import React from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'


export default function SortableItem({ field, onUpdateLabel, onUpdateOptions, onUpdateRequired, onRemove }) {
const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: field.id })
const style = { transform: CSS.Transform.toString(transform), transition }

const isPageBreak = field.type === 'page-break'

const setOption = (idx, val) => {
const clone = [...(field.options || [])]
clone[idx] = val
onUpdateOptions(field.id, clone)
}


return (
<div ref={setNodeRef} style={style} className={`p-4 rounded mb-3 ${isPageBreak ? 'bg-purple-100 border-2 border-purple-300' : 'bg-white border'}`}>
<div className="flex items-center justify-between">
<div {...attributes} {...listeners} className="text-gray-400 cursor-grab">⠿</div>
<div className="flex gap-2">
<button onClick={() => onRemove(field.id)} className="btn">Delete</button>
</div>
</div>

{isPageBreak && (
<div className="mt-3 text-center">
<div className="text-purple-700 font-semibold text-sm">PAGE BREAK</div>
<p className="text-xs text-purple-600 mt-1">Starts a new page in the form</p>
</div>
)}

{!isPageBreak && (
<>
<input
className="w-full border p-2 rounded mt-3"
value={field.label}
onChange={(e) => onUpdateLabel(field.id, e.target.value)}
placeholder="Field label"
/>

<label className="flex items-center gap-2 mt-3 cursor-pointer">
<input
type="checkbox"
checked={field.required || false}
onChange={(e) => onUpdateRequired(field.id, e.target.checked)}
className="w-4 h-4"
/>
<span className="text-sm font-medium">Required field</span>
</label>

{(field.type === 'checkbox' || field.type === 'radio' || field.type === 'select') && (
<div className="mt-2">
<div className="text-sm font-medium mb-2">Options</div>
{(field.options || []).map((opt, i) => (
<input
key={i}
className="w-full border p-2 rounded mb-2"
value={opt}
onChange={(e) => setOption(i, e.target.value)}
/>
))}
</div>
)}
</>
)}
</div>
)
}