import React from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { Highlight, themes } from 'prism-react-renderer'

const MarkdownRenderer = ({ markdownContent }) => {
  const processedContent = markdownContent
    // Convert field: description format to bold field names (only if not a bullet point)
    .replace(/^(?!-\s)(\w+)\s*:\s*(.*)$/gm, (match, field, description) => {
      return `- **${field}**: ${description}`
    })
    // Handle multiline field descriptions
    .replace(
      /(-\s\*\*.+?\*\*:.*?)(\n\s{2,}.+?)(?=\n-\s|\n$|\n\w)/gs,
      (match, firstLine, continuation) => {
        return `${firstLine} ${continuation.trim()}`
      },
    )
    .replace(/<div[^>]*>\s*(```[\s\S]*?```)\s*<\/div>/gm, (match, codeBlock) => {
      return `\n\n${codeBlock.trim()}\n\n`
    })

  return (
    <div
      style={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '24px',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        lineHeight: 1.6,
        color: '#24292e',
      }}
    >
      <Markdown
        rehypePlugins={[rehypeRaw]}
        remarkPlugins={[remarkGfm]}
        components={{
          // Headings
          h1: ({ node, ...props }) => (
            <h1
              style={{
                fontSize: '2em',
                borderBottom: '1px solid #eaecef',
                paddingBottom: '0.3em',
                margin: '24px 0 16px',
                fontWeight: 600,
              }}
              {...props}
            />
          ),
          h2: ({ node, ...props }) => (
            <h2
              style={{
                fontSize: '1.5em',
                borderBottom: '1px solid #eaecef',
                paddingBottom: '0.3em',
                margin: '24px 0 16px',
                fontWeight: 600,
              }}
              {...props}
            />
          ),
          h3: ({ node, ...props }) => (
            <h3
              style={{
                fontSize: '1.25em',
                margin: '24px 0 16px',
                fontWeight: 600,
              }}
              {...props}
            />
          ),

          // Paragraphs
          p: ({ node, ...props }) => (
            <p
              style={{
                margin: '16px 0',
              }}
              {...props}
            />
          ),

          // Lists
          ul: ({ node, ...props }) => (
            <ul
              style={{
                paddingLeft: '2em',
                margin: '16px 0',
                listStyleType: 'disc', // Ensure bullets are visible
              }}
              {...props}
            />
          ),
          ol: ({ node, ...props }) => (
            <ol
              style={{
                paddingLeft: '2em',
                margin: '16px 0',
                listStyleType: 'decimal', // This ensures numbers are shown
              }}
              {...props}
            />
          ),
          li: ({ node, ordered, ...props }) => (
            <li
              style={{
                marginBottom: '0.5em',
                display: 'list-item', // Ensures proper list item rendering
                // Add indentation for nested lists
                ...(ordered && {
                  paddingLeft: '0.5em',
                }),
              }}
              {...props}
            />
          ),

          // Code blocks with syntax highlighting
          code: ({ node, inline, className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '')

            if (match) {
              return (
                <Highlight
                  theme={themes.github}
                  code={String(children).replace(/\n$/, '')}
                  language={match?.[1] || 'text'}
                >
                  {({ className, style, tokens, getLineProps, getTokenProps }) => (
                    <div style={{ position: 'relative' }}>
                      <pre
                        className={className}
                        style={{
                          ...style,
                          padding: '16px',
                          borderRadius: '6px',
                          overflow: 'auto',
                          margin: '16px 0',
                          scrollbarWidth: 'thin', // For Firefox
                        }}
                        css={{
                          '&::-webkit-scrollbar': {
                            height: '6px',
                            width: '6px',
                          },
                          '&::-webkit-scrollbar-thumb': {
                            backgroundColor: '#d6d6d6',
                            borderRadius: '3px',
                          },
                          '&::-webkit-scrollbar-track': {
                            backgroundColor: '#f1f1f1',
                            borderRadius: '3px',
                          },
                        }}
                      >
                        {tokens.map((line, i) => (
                          <div key={i} {...getLineProps({ line, key: i })}>
                            {line.map((token, key) => (
                              <span key={key} {...getTokenProps({ token, key })} />
                            ))}
                          </div>
                        ))}
                      </pre>
                    </div>
                  )}
                </Highlight>
              )
            }
            return (
              <code
                style={{
                  backgroundColor: 'rgba(27, 31, 35, 0.05)',
                  padding: '0.2em 0.4em',
                  borderRadius: '6px',
                  fontSize: '85%',
                  fontFamily: 'monospace',
                  whiteSpace: 'pre-wrap',
                }}
                {...props}
              >
                {children}
              </code>
            )
          },

          // Links
          a: ({ node, ...props }) => (
            <a
              style={{
                color: '#0366d6',
                textDecoration: 'none',
                ':hover': {
                  textDecoration: 'underline',
                },
              }}
              {...props}
            />
          ),

          // Bold text
          strong: ({ node, ...props }) => <strong style={{ fontWeight: 600 }} {...props} />,

          // Tables
          table: ({ node, ...props }) => (
            <table
              style={{
                borderCollapse: 'collapse',
                width: '100%',
                margin: '16px 0',
                display: 'block',
                overflow: 'auto',
                scrollbarWidth: 'thin', // For Firefox
              }}
              css={{
                '&::-webkit-scrollbar': {
                  height: '6px',
                  width: '6px',
                },
                '&::-webkit-scrollbar-thumb': {
                  backgroundColor: '#d6d6d6',
                  borderRadius: '3px',
                },
                '&::-webkit-scrollbar-track': {
                  backgroundColor: '#f1f1f1',
                  borderRadius: '3px',
                },
              }}
              {...props}
            />
          ),
          th: ({ node, ...props }) => (
            <th
              style={{
                border: '1px solid #dfe2e5',
                padding: '6px 13px',
                fontWeight: 600,
                textAlign: 'left',
              }}
              {...props}
            />
          ),
          td: ({ node, ...props }) => (
            <td
              style={{
                border: '1px solid #dfe2e5',
                padding: '6px 13px',
              }}
              {...props}
            />
          ),
        }}
      >
        {processedContent}
      </Markdown>
    </div>
  )
}

export default MarkdownRenderer
