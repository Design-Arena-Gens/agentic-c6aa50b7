'use client'

import { useState } from 'react'

export default function Home() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('Hnhihnu')

  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        maxWidth: '500px',
        width: '100%'
      }}>
        <h1 style={{
          fontSize: '3rem',
          margin: '0 0 20px 0',
          color: '#333',
          textAlign: 'center'
        }}>
          {text}
        </h1>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          marginTop: '30px'
        }}>
          <div style={{
            textAlign: 'center',
            fontSize: '2rem',
            color: '#667eea',
            fontWeight: 'bold'
          }}>
            Count: {count}
          </div>

          <div style={{
            display: 'flex',
            gap: '10px',
            justifyContent: 'center'
          }}>
            <button
              onClick={() => setCount(count + 1)}
              style={{
                padding: '12px 24px',
                fontSize: '1rem',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'transform 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              Increment
            </button>

            <button
              onClick={() => setCount(count - 1)}
              style={{
                padding: '12px 24px',
                fontSize: '1rem',
                background: '#764ba2',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'transform 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              Decrement
            </button>

            <button
              onClick={() => setCount(0)}
              style={{
                padding: '12px 24px',
                fontSize: '1rem',
                background: '#555',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'transform 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              Reset
            </button>
          </div>

          <div style={{
            marginTop: '20px'
          }}>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text..."
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '1rem',
                border: '2px solid #667eea',
                borderRadius: '8px',
                boxSizing: 'border-box'
              }}
            />
          </div>
        </div>
      </div>
    </main>
  )
}
