"use client";

import { useEffect, useState } from "react";
import { validateFieldValue } from "../utils/form-utils";

export default function DynamicFormPage() {
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formValues, setFormValues] = useState({});
  const [currentPage, setCurrentPage] = useState(0);
  const [pages, setPages] = useState([]);
  const [errors, setErrors] = useState({});
  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/forms");
        const data = await res.json();
        setFields(data || []);
        
        // Split fields into pages based on page-break fields
        const pagesArray = [];
        let currentPageFields = [];
        
        for (const field of (data || [])) {
          if (field.type === 'page-break') {
            if (currentPageFields.length > 0) {
              pagesArray.push(currentPageFields);
              currentPageFields = [];
            }
          } else {
            currentPageFields.push(field);
          }
        }
        
        // Add remaining fields as last page
        if (currentPageFields.length > 0) {
          pagesArray.push(currentPageFields);
        }
        
        // If no pages were created, add all fields as single page
        if (pagesArray.length === 0 && (data || []).length > 0) {
          pagesArray.push(data);
        }
        
        setPages(pagesArray.length > 0 ? pagesArray : [[]]);
      } catch (err) {
        console.error("Failed to load dynamic form:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function handleChange(id, value) {
    setFormValues((prev) => ({ ...prev, [id]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    
    // Validate all fields across all pages
    const allErrors = {};
    for (const field of fields) {
      if (field.type === 'page-break') continue;
      const value = formValues[field.id];
      if (!validateFieldValue(field, value)) {
        allErrors[field.id] = `${field.label} is required`;
      }
    }

    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      alert('Please fill in all required fields');
      return;
    }

    console.log("Submitted form values:", formValues);
    alert("Form submitted! Check console for data.");
  }

  function goToSummary() {
    if (validateCurrentPage()) {
      setShowSummary(true);
      setErrors({});
    }
  }

  function goBackFromSummary() {
    setShowSummary(false);
    setCurrentPage(pages.length - 1);
  }

  function submitFromSummary() {
    // Final validation of all fields
    const allErrors = {};
    for (const field of fields) {
      if (field.type === 'page-break') continue;
      const value = formValues[field.id];
      if (!validateFieldValue(field, value)) {
        allErrors[field.id] = `${field.label} is required`;
      }
    }

    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      alert('Please fill in all required fields');
      return;
    }

    console.log("Submitted form values:", formValues);
    alert("Form submitted successfully! Check console for data.");
  }

  function formatValue(field, value) {
    if (!value) return 'Not provided';
    
    if (field.type === 'checkbox' && typeof value === 'object') {
      const selected = Object.keys(value).filter(k => value[k] === true);
      return selected.length > 0 ? selected.join(', ') : 'None selected';
    }
    
    return value.toString();
  }

  function validateCurrentPage() {
    const pageFields = pages[currentPage] || [];
    const newErrors = {};
    let isValid = true;

    for (const field of pageFields) {
      const value = formValues[field.id];
      if (!validateFieldValue(field, value)) {
        newErrors[field.id] = `${field.label} is required`;
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  }

  function goToPreviousPage() {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      setErrors({});
    }
  }

  function goToNextPage() {
    if (validateCurrentPage()) {
      if (currentPage < pages.length - 1) {
        setCurrentPage(currentPage + 1);
        setErrors({});
      } else {
        // On last page, go to summary instead of next page
        goToSummary();
      }
    }
  }

  if (loading) {
    return <div className="p-6 text-gray-600">Loading form…</div>;
  }

  if (pages.length === 0 || fields.length === 0) {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <p className="text-gray-600">No form fields found.</p>
      </div>
    );
  }

  const pageFields = pages[currentPage] || [];
  const isFirstPage = currentPage === 0;
  const isLastPage = currentPage === pages.length - 1;

  // If showing summary, render summary page
  if (showSummary) {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <h1 className="text-2xl font-semibold mb-6">Form Summary</h1>
        <p className="text-gray-600 mb-6">Please review your information before submitting:</p>

        <div className="bg-gray-50 border rounded-lg p-6 space-y-6">
          {fields.map((field) => {
            if (field.type === 'page-break') return null;
            
            const value = formValues[field.id];
            const displayValue = formatValue(field, value);
            
            return (
              <div key={field.id} className="border-b pb-4 last:border-b-0">
                <div className="text-sm font-medium text-gray-500 mb-1">
                  {field.label}
                  {field.required && <span className="text-red-500 ml-1">*</span>}
                </div>
                <div className="text-base text-gray-900">{displayValue}</div>
              </div>
            );
          })}
        </div>

        <div className="flex gap-3 justify-between mt-8 pt-4 border-t">
          <button
            type="button"
            onClick={goBackFromSummary}
            className="px-4 py-2 rounded bg-gray-600 text-white hover:bg-gray-700"
          >
            Back to Edit
          </button>

          <button
            type="button"
            onClick={submitFromSummary}
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          >
            Submit Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold mb-2">Dynamic Form</h1>
      
      {pages.length > 1 && (
        <div className="text-sm text-gray-600 mb-6">
          Page {currentPage + 1} of {pages.length + 1}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {pageFields.map((field) => (
          <div key={field.id} className="space-y-2">
            <label className="block font-medium">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>

            {/* Text */}
            {field.type === "text" && (
              <>
                <input
                  type="text"
                  className={`border p-2 rounded w-full ${errors[field.id] ? 'border-red-500' : ''}`}
                  value={formValues[field.id] || ""}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                />
                {errors[field.id] && <p className="text-red-500 text-sm">{errors[field.id]}</p>}
              </>
            )}

            {/* Textarea */}
            {field.type === "textarea" && (
              <>
                <textarea
                  className={`border p-2 rounded w-full ${errors[field.id] ? 'border-red-500' : ''}`}
                  rows={4}
                  value={formValues[field.id] || ""}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                />
                {errors[field.id] && <p className="text-red-500 text-sm">{errors[field.id]}</p>}
              </>
            )}

            {/* Checkbox */}
            {field.type === "checkbox" && (
              <>
                <div className="flex flex-col gap-1">
                  {field.options?.map((opt) => (
                    <label key={opt} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={formValues[field.id]?.[opt] || false}
                        onChange={(e) =>
                          handleChange(field.id, {
                            ...(formValues[field.id] || {}),
                            [opt]: e.target.checked,
                          })
                        }
                      />
                      {opt}
                    </label>
                  ))}
                </div>
                {errors[field.id] && <p className="text-red-500 text-sm">{errors[field.id]}</p>}
              </>
            )}

            {/* Radio */}
            {field.type === "radio" && (
              <>
                <div className="flex flex-col gap-1">
                  {field.options?.map((opt) => (
                    <label key={opt} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name={field.id}
                        value={opt}
                        checked={formValues[field.id] === opt}
                        onChange={() => handleChange(field.id, opt)}
                      />
                      {opt}
                    </label>
                  ))}
                </div>
                {errors[field.id] && <p className="text-red-500 text-sm">{errors[field.id]}</p>}
              </>
            )}

            {/* Select */}
            {field.type === "select" && (
              <>
                <select
                  className={`border p-2 rounded w-full ${errors[field.id] ? 'border-red-500' : ''}`}
                  value={formValues[field.id] || ""}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                >
                  <option value="">Select one</option>
                  {field.options?.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors[field.id] && <p className="text-red-500 text-sm">{errors[field.id]}</p>}
              </>
            )}
          </div>
        ))}

        {/* Navigation Buttons */}
        <div className="flex gap-3 justify-between mt-8 pt-4 border-t">
          <button
            type="button"
            onClick={goToPreviousPage}
            disabled={isFirstPage}
            className={`px-4 py-2 rounded ${
              isFirstPage
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-gray-600 text-white hover:bg-gray-700"
            }`}
          >
            Previous
          </button>

          <button
            type="button"
            onClick={goToNextPage}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {isLastPage ? "Review" : "Next"}
          </button>
        </div>
      </form>
    </div>
  );
}
