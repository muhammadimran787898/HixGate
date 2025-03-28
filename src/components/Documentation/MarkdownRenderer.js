import React, { useMemo } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { Highlight, themes } from 'prism-react-renderer'

const MarkdownRenderer = ({ markdownContent = '' }) => {
  const transformedContent = useMemo(() => {
    return (
      markdownContent
        // Convert "key: value" format into "- **key**: value"
        .replace(/^(?!-\s)(\w+)\s*:\s*(.*)$/gm, (match, field, description) => {
          return `- **${field}**: ${description}`
        })
        // Combine lines that are part of the same bullet (indented continuation)
        .replace(
          /(-\s\*\*.+?\*\*:.*?)(\n\s{2,}.+?)(?=\n-\s|\n$|\n\w)/gs,
          (match, firstLine, continuation) => {
            return `${firstLine} ${continuation.trim()}`
          },
        )
        // Extract code blocks from <div> wrapper
        .replace(/<div[^>]*>\s*(```[\s\S]*?```)\s*<\/div>/gm, (match, codeBlock) => {
          return `\n\n${codeBlock.trim()}\n\n`
        })
    )
  }, [markdownContent])

  // Shared scroll styles
  const scrollbarCss = {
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
  }

  return (
    <div
      style={{
        maxWidth: '100%',
        margin: '0 auto',
        padding: '14px',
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
          h1: (props) => (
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
          h2: (props) => (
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
          h3: (props) => (
            <h3
              style={{
                fontSize: '1.25em',
                margin: '24px 0 16px',
                fontWeight: 600,
              }}
              {...props}
            />
          ),
          p: (props) => (
            <p
              style={{
                margin: '16px 0',
              }}
              {...props}
            />
          ),
          ul: (props) => (
            <ul
              style={{
                paddingLeft: '2em',
                margin: '16px 0',
                listStyleType: 'disc',
              }}
              {...props}
            />
          ),
          ol: (props) => (
            <ol
              style={{
                paddingLeft: '2em',
                margin: '16px 0',
                listStyleType: 'decimal',
              }}
              {...props}
            />
          ),
          li: ({ ordered, ...props }) => (
            <li
              style={{
                marginBottom: '0.5em',
                display: 'list-item',
                ...(ordered && { paddingLeft: '0.5em' }),
              }}
              {...props}
            />
          ),
          code: ({ className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '')

            if (match) {
              return (
                <Highlight
                  theme={themes.github}
                  code={String(children).replace(/\n$/, '')}
                  language={match[1]}
                >
                  {({ className, style, tokens, getLineProps, getTokenProps }) => (
                    <div
                      style={{
                        maxWidth: '100%',
                        overflow: 'auto', // 👈 Enables BOTH horizontal and vertical scrolls
                        margin: '16px 0',
                        borderRadius: '6px',
                      }}
                    >
                      <pre
                        className={className}
                        style={{
                          ...style,
                          minWidth: '700px',
                          maxHeight: '500px', // 👈 This enables vertical scroll when needed
                          padding: '16px',
                          overflow: 'auto', // 👈 Needed again to apply on <pre>
                          whiteSpace: 'pre',
                          scrollbarWidth: 'thin',
                        }}
                        css={scrollbarCss}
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
          a: (props) => (
            <a
              style={{
                color: '#0366d6',
                textDecoration: 'none',
              }}
              {...props}
            />
          ),
          strong: (props) => <strong style={{ fontWeight: 600 }} {...props} />,
          table: (props) => (
            <table
              style={{
                borderCollapse: 'collapse',
                width: '100%',
                margin: '16px 0',
                display: 'block',
                overflow: 'auto',
                scrollbarWidth: 'thin',
              }}
              css={scrollbarCss}
              {...props}
            />
          ),
          th: (props) => (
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
          td: (props) => (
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
        {transformedContent}
      </Markdown>
    </div>
  )
}

export default MarkdownRenderer
