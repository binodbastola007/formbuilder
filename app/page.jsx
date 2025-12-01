export default function Home() {
return (
<div>
<h1 className="text-2xl font-semibold mb-4">Next.js Form Builder</h1>
<p className="mb-6">Quick links:</p>
<div className="flex gap-4">
<a href="/form-builder" className="btn bg-white">Open Builder</a>
<a href="/dynamic-form" className="btn bg-white">View Generated Form</a>
</div>
</div>
)
}