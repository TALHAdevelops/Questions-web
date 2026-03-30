import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Highlight, themes } from 'prism-react-renderer'

export default function QuestionCard({ question, index }) {
  const [showCode, setShowCode] = useState(false)
  const Preview = question.preview

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
    >
      <span className="card-number">Q{question.id}</span>
      <h2>{question.title}</h2>

      <div className="preview-box">
        <Preview />
      </div>

      <button className="toggle-btn" onClick={() => setShowCode(prev => !prev)}>
        {showCode ? '▲ Hide Code' : '▼ Show Code'}
      </button>

      <AnimatePresence>
        {showCode && (
          <motion.div
            className="code-block"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Highlight theme={themes.nightOwl} code={question.code} language="jsx">
              {({ style, tokens, getLineProps, getTokenProps }) => (
                <pre style={style}>
                  {tokens.map((line, i) => (
                    <div key={i} {...getLineProps({ line })}>
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </div>
                  ))}
                </pre>
              )}
            </Highlight>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
