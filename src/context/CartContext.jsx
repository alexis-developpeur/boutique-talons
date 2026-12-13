/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useReducer, useEffect } from 'react';

// Types d'actions
const ADD_ITEM = 'ADD_ITEM';
const REMOVE_ITEM = 'REMOVE_ITEM';
const UPDATE_QTY = 'UPDATE_QTY';
const CLEAR_CART = 'CLEAR_CART';
const SET_SIZE = 'SET_SIZE';
const SET_COLOR = 'SET_COLOR';

// État initial
const initialState = {
  items: [], // [{ id, name, price, size, color, quantity, image }]
  total: 0,
};

function findCartItemIndex(items, payload) {
  return items.findIndex(item =>
    item.id === payload.id &&
    (payload.size === undefined || item.size === payload.size) &&
    (payload.color === undefined || item.color === payload.color)
  );
}

function getInitialCartState() {
  try {
    const stored = localStorage.getItem('anna-talon-cart');
    if (!stored) return initialState;

    const parsed = JSON.parse(stored);
    const items = Array.isArray(parsed.items) ? parsed.items : [];
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return { items, total };
  } catch (error) {
    console.error('Erreur chargement panier', error);
    return initialState;
  }
}

// Réducteur
function cartReducer(state, action) {
  switch (action.type) {
    case ADD_ITEM: {
      const existing = state.items.find(item => item.id === action.payload.id && item.size === action.payload.size && item.color === action.payload.color);
      if (existing) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id && item.size === action.payload.size && item.color === action.payload.color
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
          total: state.total + action.payload.price * action.payload.quantity,
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: action.payload.quantity }],
        total: state.total + action.payload.price * action.payload.quantity,
      };
    }

    case REMOVE_ITEM: {
      const itemIndex = findCartItemIndex(state.items, action.payload);
      if (itemIndex < 0) return state;

      const itemToRemove = state.items[itemIndex];
      return {
        ...state,
        items: state.items.filter((_, index) => index !== itemIndex),
        total: state.total - itemToRemove.price * itemToRemove.quantity,
      };
    }

    case UPDATE_QTY: {
      const itemIndex = findCartItemIndex(state.items, action.payload);
      if (itemIndex < 0) return state;

      const updatedItems = state.items.map((item, index) =>
        index === itemIndex ? { ...item, quantity: action.payload.quantity } : item
      );
      const newTotal = updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      return { ...state, items: updatedItems, total: newTotal };
    }

    case CLEAR_CART:
      return { ...initialState };

    case SET_SIZE: {
      const updatedItems = state.items.map(item =>
        item.id === action.payload.id ? { ...item, size: action.payload.size } : item
      );
      return { ...state, items: updatedItems };
    }

    case SET_COLOR: {
      const updatedItems = state.items.map(item =>
        item.id === action.payload.id ? { ...item, color: action.payload.color } : item
      );
      return { ...state, items: updatedItems };
    }

    default:
      return state;
  }
}

// Context
const CartContext = createContext({
  state: initialState,
  addItem: () => {},
  removeItem: () => {},
  updateQty: () => {},
  clearCart: () => {},
  setSize: () => {},
  setColor: () => {},
});

// Hook
export const useCart = () => useContext(CartContext);

// Provider
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState, getInitialCartState);

  // Sauvegarder dans localStorage à chaque changement
  useEffect(() => {
    try {
      localStorage.setItem('anna-talon-cart', JSON.stringify({
        items: state.items,
        total: state.total,
      }));
    } catch (e) {
      console.error('Erreur sauvegarde panier', e);
    }
  }, [state.items, state.total]);

  // Actions dispatchées
  const addItem = (product, quantity = 1, size = '', color = '') => {
    const price = product.price;

    dispatch({
      type: ADD_ITEM,
      payload: {
        id: product.id,
        name: product.name,
        price,
        size,
        color,
        quantity,
        image: product.images?.[0] || '/placeholder.svg?height=200&width=250',
      },
    });
  };

  const removeItem = (id, size, color) => {
    dispatch({ type: REMOVE_ITEM, payload: { id, size, color } });
  };

  const updateQty = (id, quantity, size, color) => {
    dispatch({ type: UPDATE_QTY, payload: { id, quantity, size, color } });
  };

  const clearCart = () => {
    dispatch({ type: CLEAR_CART });
  };

  const setSize = (id, size) => {
    dispatch({ type: SET_SIZE, payload: { id, size } });
  };

  const setColor = (id, color) => {
    dispatch({ type: SET_COLOR, payload: { id, color } });
  };

  return (
    <CartContext.Provider value={{ state, addItem, removeItem, updateQty, clearCart, setSize, setColor }}>
      {children}
    </CartContext.Provider>
  );
};