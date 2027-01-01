"use client"

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react"
import { toast } from "sonner"
import { getProductById } from "@/data/products"
import { MAX_LINE_QUANTITY } from "@/lib/constants"
import { formatPrice } from "@/lib/format"
import type { Product } from "@/types/catalog"

interface CartLine {
  productId: string
  quantity: number
}

interface StoreState {
  lines: CartLine[]
  wishlist: string[]
  cartOpen: boolean
}

type StoreAction =
  | { type: "add"; productId: string; quantity: number }
  | { type: "setQuantity"; productId: string; quantity: number }
  | { type: "remove"; productId: string }
  | { type: "toggleWishlist"; productId: string }
  | { type: "setCartOpen"; open: boolean }

function storeReducer(state: StoreState, action: StoreAction): StoreState {
  switch (action.type) {
    case "add": {
      const existing = state.lines.find((line) => line.productId === action.productId)
      const lines = existing
        ? state.lines.map((line) =>
            line.productId === action.productId
              ? { ...line, quantity: Math.min(MAX_LINE_QUANTITY, line.quantity + action.quantity) }
              : line,
          )
        : [
            ...state.lines,
            { productId: action.productId, quantity: Math.min(MAX_LINE_QUANTITY, action.quantity) },
          ]
      return { ...state, lines }
    }
    case "setQuantity": {
      if (action.quantity <= 0) {
        return { ...state, lines: state.lines.filter((line) => line.productId !== action.productId) }
      }
      return {
        ...state,
        lines: state.lines.map((line) =>
          line.productId === action.productId
            ? { ...line, quantity: Math.min(MAX_LINE_QUANTITY, action.quantity) }
            : line,
        ),
      }
    }
    case "remove":
      return { ...state, lines: state.lines.filter((line) => line.productId !== action.productId) }
    case "toggleWishlist":
      return {
        ...state,
        wishlist: state.wishlist.includes(action.productId)
          ? state.wishlist.filter((id) => id !== action.productId)
          : [...state.wishlist, action.productId],
      }
    case "setCartOpen":
      return { ...state, cartOpen: action.open }
  }
}

export interface CartItem {
  product: Product
  quantity: number
  lineTotal: number
}

interface StoreContextValue {
  cartItems: CartItem[]
  cartCount: number
  subtotal: number
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
  addItem: (productId: string, quantity?: number) => void
  setQuantity: (productId: string, quantity: number) => void
  removeItem: (productId: string) => void
  quantityInCart: (productId: string) => number
  wishlist: string[]
  isWishlisted: (productId: string) => boolean
  toggleWishlist: (productId: string) => void
}

const StoreContext = createContext<StoreContextValue | null>(null)

const initialState: StoreState = { lines: [], wishlist: [], cartOpen: false }

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(storeReducer, initialState)

  const setCartOpen = useCallback((open: boolean) => {
    dispatch({ type: "setCartOpen", open })
  }, [])

  const addItem = useCallback((productId: string, quantity = 1) => {
    const product = getProductById(productId)
    if (!product) return

    dispatch({ type: "add", productId, quantity })
    toast.success("Added to your bag", {
      description: `${product.name} · ${formatPrice(product.price)}`,
      action: { label: "View bag", onClick: () => dispatch({ type: "setCartOpen", open: true }) },
    })
  }, [])

  const setQuantity = useCallback((productId: string, quantity: number) => {
    dispatch({ type: "setQuantity", productId, quantity })
  }, [])

  const removeItem = useCallback((productId: string) => {
    const product = getProductById(productId)
    dispatch({ type: "remove", productId })
    toast("Removed from your bag", { description: product?.name })
  }, [])

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = getProductById(productId)
      const wasSaved = state.wishlist.includes(productId)
      dispatch({ type: "toggleWishlist", productId })

      if (!product) return
      if (wasSaved) {
        toast("Removed from wishlist", { description: product.name })
      } else {
        toast.success("Saved to wishlist", { description: product.name })
      }
    },
    [state.wishlist],
  )

  const cartItems = useMemo<CartItem[]>(() => {
    return state.lines.flatMap((line) => {
      const product = getProductById(line.productId)
      if (!product) return []
      return [{ product, quantity: line.quantity, lineTotal: product.price * line.quantity }]
    })
  }, [state.lines])

  const cartCount = useMemo(
    () => state.lines.reduce((total, line) => total + line.quantity, 0),
    [state.lines],
  )

  const subtotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.lineTotal, 0),
    [cartItems],
  )

  const quantityInCart = useCallback(
    (productId: string) => state.lines.find((line) => line.productId === productId)?.quantity ?? 0,
    [state.lines],
  )

  const isWishlisted = useCallback(
    (productId: string) => state.wishlist.includes(productId),
    [state.wishlist],
  )

  const value = useMemo<StoreContextValue>(
    () => ({
      cartItems,
      cartCount,
      subtotal,
      cartOpen: state.cartOpen,
      setCartOpen,
      addItem,
      setQuantity,
      removeItem,
      quantityInCart,
      wishlist: state.wishlist,
      isWishlisted,
      toggleWishlist,
    }),
    [
      cartItems,
      cartCount,
      subtotal,
      state.cartOpen,
      state.wishlist,
      setCartOpen,
      addItem,
      setQuantity,
      removeItem,
      quantityInCart,
      isWishlisted,
      toggleWishlist,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider")
  }
  return context
}
