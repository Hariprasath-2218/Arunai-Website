import api from './api';

export const departmentService = {
  // Get all departments
  getAllDepartments: async () => {
    try {
      const response = await api.get('/departments');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get department by slug
  getDepartmentBySlug: async (slug) => {
    try {
      const response = await api.get(`/departments/${slug}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Create department (Admin)
  createDepartment: async (departmentData) => {
    try {
      const response = await api.post('/departments', departmentData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update department (Admin)
  updateDepartment: async (id, departmentData) => {
    try {
      const response = await api.put(`/departments/id/${id}`, departmentData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Delete department (Admin)
  deleteDepartment: async (id) => {
    try {
      const response = await api.delete(`/departments/id/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get faculty by department
  getFacultyByDepartment: async (departmentId) => {
    try {
      const response = await api.get(`/faculty/department/${departmentId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get events by department
  getEventsByDepartment: async (departmentId, params = {}) => {
    try {
      const response = await api.get(`/events/department/${departmentId}`, { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get gallery by department
  getGalleryByDepartment: async (departmentId, params = {}) => {
    try {
      const response = await api.get(`/gallery/department/${departmentId}`, { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get alumni testimonials
  getAlumniTestimonials: async (departmentId, params = {}) => {
    try {
      const response = await api.get(`/alumni/testimonials/${departmentId}`, { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};