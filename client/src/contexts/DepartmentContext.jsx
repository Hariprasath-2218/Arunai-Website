import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { departmentService } from '../services/departmentService';

const DepartmentContext = createContext();

const initialState = {
  departments: [],
  currentDepartment: null,
  faculty: [],
  events: [],
  gallery: [],
  alumni: [],
  loading: false,
  error: null
};

const departmentReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    
    case 'SET_DEPARTMENTS':
      return { ...state, departments: action.payload, loading: false };
    
    case 'SET_CURRENT_DEPARTMENT':
      return { ...state, currentDepartment: action.payload, loading: false };
    
    case 'SET_FACULTY':
      return { ...state, faculty: action.payload };
    
    case 'SET_EVENTS':
      return { ...state, events: action.payload };
    
    case 'SET_GALLERY':
      return { ...state, gallery: action.payload };
    
    case 'SET_ALUMNI':
      return { ...state, alumni: action.payload };
    
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    
    default:
      return state;
  }
};

export const DepartmentProvider = ({ children }) => {
  const [state, dispatch] = useReducer(departmentReducer, initialState);

  const getAllDepartments = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await departmentService.getAllDepartments();
      dispatch({ type: 'SET_DEPARTMENTS', payload: response.data });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message || 'Failed to fetch departments' });
    }
  }, []);

  const getDepartmentBySlug = useCallback(async (slug) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await departmentService.getDepartmentBySlug(slug);
      dispatch({ type: 'SET_CURRENT_DEPARTMENT', payload: response.data });
      
      // Set related data
      if (response.data.faculty) {
        dispatch({ type: 'SET_FACULTY', payload: response.data.faculty });
      }
      if (response.data.events) {
        dispatch({ type: 'SET_EVENTS', payload: response.data.events });
      }
      if (response.data.gallery) {
        dispatch({ type: 'SET_GALLERY', payload: response.data.gallery });
      }
      if (response.data.alumni) {
        dispatch({ type: 'SET_ALUMNI', payload: response.data.alumni });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message || 'Failed to fetch department' });
    }
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, []);

  const value = {
    ...state,
    getAllDepartments,
    getDepartmentBySlug,
    clearError
  };

  return (
    <DepartmentContext.Provider value={value}>
      {children}
    </DepartmentContext.Provider>
  );
};

export const useDepartment = () => {
  const context = useContext(DepartmentContext);
  if (!context) {
    throw new Error('useDepartment must be used within a DepartmentProvider');
  }
  return context;
};