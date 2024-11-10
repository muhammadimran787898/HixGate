import React, { useState } from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { Copy, Check } from 'lucide-react'

// Code Snippet Component
const CodeSnippet = ({ snippets }) => {
  const [activeLanguage, setActiveLanguage] = useState(Object.keys(snippets)[0])
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(snippets[activeLanguage])
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="mt-4 rounded-lg overflow-hidden border border-gray-700 ">
      {/* Language Tabs */}
      <div className="flex bg-[#1e1e1e] border-b border-gray-700">
        {Object.keys(snippets).map((lang) => (
          <button
            key={lang}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeLanguage === lang
                ? 'text-[#f0f0f0] border-b-2 border-blue-500 bg-[#2d2d2d]'
                : 'text-[#8a8a8a] hover:text-[#dadada] hover:bg-[#2d2d2d]'
            }`}
            onClick={() => setActiveLanguage(lang)}
          >
            {lang}
          </button>
        ))}
      </div>

      {/* Code Display */}
      <div className="relative">
        <div className="">
          <SyntaxHighlighter
            language={activeLanguage.toLowerCase()}
            style={vscDarkPlus}
            customStyle={{
              margin: 0,
              borderRadius: 0,
              background: '#1e1e1e',
              padding: '1rem',
              paddingRight: '3.5rem', // Make space for copy button
              maxHeight: '20rem',
            }}
            showLineNumbers={true}
          >
            {snippets[activeLanguage]}
          </SyntaxHighlighter>
        </div>

        <button
          className="absolute top-2 right-2 p-2 text-gray-400 hover:text-white bg-[#2d2d2d] rounded group flex items-center gap-2 z-10 shadow-md"
          onClick={handleCopy}
        >
          {copied ? (
            <>
              <Check size={16} className="text-green-500" />
              <span className="text-xs">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={16} />
              <span className="text-xs hidden group-hover:inline">Copy code</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default CodeSnippet
