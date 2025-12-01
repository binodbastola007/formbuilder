import './globals.css'


export const metadata = {
title: 'Form Builder',
}


export default function RootLayout({ children }) {
return (
<html lang="en">
<body className="bg-gray-50 min-h-screen text-gray-900">
<div className="max-w-6xl mx-auto p-6">{children}</div>
</body>
</html>
)
}