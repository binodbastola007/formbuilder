'use client'

import { useState } from 'react'
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'
import { nanoid } from 'nanoid'
import Toolbar from './toolbar'
import SortableItem from './sortable-item'

export default function FormBuilder() {
const [fields, setFields] = useState([])

const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))


const addField = (type) => {
const id = nanoid()
setFields((s) => [
...s,
{
id,
type,
label: type === 'page-break' ? '' : (type === 'text' ? 'Text input' : `${type} label`),
required: type === 'page-break' ? false : false,
options: type === 'checkbox' || type === 'radio' || type === 'select' ? ['Option 1', 'Option 2'] : [],
},
])
}


const removeField = (id) => setFields((s) => s.filter((f) => f.id !== id))

const updateLabel = (id, newLabel) => setFields((s) => s.map((f) => (f.id === id ? { ...f, label: newLabel } : f)))
const updateOptions = (id, options) => setFields((s) => s.map((f) => (f.id === id ? { ...f, options } : f)))
const updateRequired = (id, required) => setFields((s) => s.map((f) => (f.id === id ? { ...f, required } : f)))


const onDragEnd = (event) => {
const { active, over } = event
if (!over) return
if (active.id === over.id) return


const oldIndex = fields.findIndex((f) => f.id === active.id)
const newIndex = fields.findIndex((f) => f.id === over.id)
setFields((f) => arrayMove(f, oldIndex, newIndex))
}


const saveForm = async () => {
try {
await fetch('/api/forms', { method: 'POST', body: JSON.stringify(fields) })
alert('Saved')
} catch {
alert('Save failed')
}
}


return (
<div className="flex gap-6">
<Toolbar onAdd={addField} />


<div className="flex-1">
<div className="flex items-center justify-between mb-4">
<h2 className="text-lg font-semibold">Form Builder</h2>
<div>
<button onClick={saveForm} className="btn bg-blue-600 text-white">Save Form</button>
</div>
</div>


<DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
<SortableContext items={fields.map((f) => f.id)} strategy={verticalListSortingStrategy}>
{fields.length === 0 && <div className="text-gray-500">Add fields from the left to begin</div>}
{fields.map((f) => (
<SortableItem
key={f.id}
field={f}
onUpdateLabel={updateLabel}
onUpdateOptions={updateOptions}
onUpdateRequired={updateRequired}
onRemove={removeField}
/>
))}
</SortableContext>
</DndContext>
</div>
</div>
)
}