import { createContext, useContext, useReducer, useEffect } from 'react'
import axios from 'axios'

const CartContext = createContext(null)

const getLS = (key, def) => { try { return JSON.parse(localStorage.getItem(key)) ?? def } catch { return def } }
const setLS = (key, val) => localStorage.setItem(key, JSON.stringify(val))

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_CART': {
      const ex = state.cart.find(i => i._id === action.product._id)
      const cart = ex
        ? state.cart.map(i => i._id === action.product._id ? { ...i, qty: i.qty + 1 } : i)
        : [...state.cart, { ...action.product, qty: 1 }]
      return { ...state, cart }
    }
    case 'REMOVE_CART':
      return { ...state, cart: state.cart.filter(i => i._id !== action.id) }
    case 'UPDATE_QTY': {
      const cart = state.cart.map(i =>
        i._id === action.id ? { ...i, qty: Math.max(1, i.qty + action.delta) } : i
      ).filter(i => i.qty > 0)
      return { ...state, cart }
    }
    case 'CLEAR_CART':
      return { ...state, cart: [] }
    case 'TOGGLE_WISH': {
      const exists = state.wishlist.includes(action.id)
      return { ...state, wishlist: exists ? state.wishlist.filter(x => x !== action.id) : [...state.wishlist, action.id] }
    }
    case 'SET_USER':
      return { ...state, user: action.user, token: action.token }
    case 'LOGOUT':
      return { ...state, user: null, token: null, cart: [], wishlist: [] }
    case 'SET_TOAST':
      return { ...state, toast: action.msg }
    case 'CLEAR_TOAST':
      return { ...state, toast: null }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, {
    cart: getLS('gc_cart', []),
    wishlist: getLS('gc_wish', []),
    user: getLS('gc_user', null),
    token: getLS('gc_token', null),
    toast: null,
  })

  useEffect(() => { setLS('gc_cart', state.cart) }, [state.cart])
  useEffect(() => { setLS('gc_wish', state.wishlist) }, [state.wishlist])
  useEffect(() => { setLS('gc_user', state.user) }, [state.user])
  useEffect(() => { setLS('gc_token', state.token) }, [state.token])

  useEffect(() => {
    if (state.token) axios.defaults.headers.common['Authorization'] = `Bearer ${state.token}`
    else delete axios.defaults.headers.common['Authorization']
  }, [state.token])

  const showToast = (msg) => {
    dispatch({ type: 'SET_TOAST', msg })
    setTimeout(() => dispatch({ type: 'CLEAR_TOAST' }), 2500)
  }

  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0)
  const cartTotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0)

  return (
    <CartContext.Provider value={{ ...state, dispatch, showToast, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
