const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Interface for contact form data
export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

// Interface for ticket data
export interface TicketData {
  title: string;
  description: string;
  category: 'academic' | 'facility' | 'financial' | 'technical' | 'other';
  priority?: 'low' | 'medium' | 'high' | 'urgent';
}

export const apiClient = {
  profile: {
    get: () => fetch(`${API_BASE_URL}/api/profile`),
  },
  news: {
    getAll: (page: number = 1) => fetch(`${API_BASE_URL}/api/news?page=${page}`),
  },
  announcements: {
    getAll: (page: number = 1) => fetch(`${API_BASE_URL}/api/announcements?page=${page}`),
  },
  programs: {
    getAll: () => fetch(`${API_BASE_URL}/api/programs`),
  },
  partners: {
    getAll: () => fetch(`${API_BASE_URL}/api/partners`),
  },
  services: {
    getAll: () => fetch(`${API_BASE_URL}/api/services`),
  },
  facilities: {
    getAll: () => fetch(`${API_BASE_URL}/api/facilities`),
  },
  contacts: {
    submit: (data: ContactFormData) => fetch(`${API_BASE_URL}/api/contacts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }),
  },
  contactInfos: {
    getAll: () => fetch(`${API_BASE_URL}/api/contact-infos`),
    getByType: (type: string) => fetch(`${API_BASE_URL}/api/contact-infos/type/${type}`),
  },
  academicCalendar: {
    getAll: (params?: { academic_year?: string; semester?: string; event_type?: string }) => {
      const queryParams = new URLSearchParams();
      if (params?.academic_year) queryParams.append('academic_year', params.academic_year);
      if (params?.semester) queryParams.append('semester', params.semester);
      if (params?.event_type) queryParams.append('event_type', params.event_type);
      return fetch(`${API_BASE_URL}/api/academic-calendar?${queryParams}`);
    },
    getCurrent: () => fetch(`${API_BASE_URL}/api/academic-calendar/current`),
    getBySemester: (semester: string) => fetch(`${API_BASE_URL}/api/academic-calendar/semester/${semester}`),
    getUpcoming: () => fetch(`${API_BASE_URL}/api/academic-calendar/upcoming`),
  },
  courseSchedules: {
    getAll: (params?: { program_id?: string; day?: string; academic_year?: string; semester?: string }) => {
      const queryParams = new URLSearchParams();
      if (params?.program_id) queryParams.append('program_id', params.program_id);
      if (params?.day) queryParams.append('day', params.day);
      if (params?.academic_year) queryParams.append('academic_year', params.academic_year);
      if (params?.semester) queryParams.append('semester', params.semester);
      return fetch(`${API_BASE_URL}/api/course-schedules?${queryParams}`);
    },
    getCurrent: () => fetch(`${API_BASE_URL}/api/course-schedules/current`),
    getByDay: (day: string) => fetch(`${API_BASE_URL}/api/course-schedules/day/${day}`),
    getByProgram: (programId: string) => fetch(`${API_BASE_URL}/api/course-schedules/program/${programId}`),
  },
  menus: {
    getAll: () => fetch(`${API_BASE_URL}/api/menus`),
    getById: (id: string) => fetch(`${API_BASE_URL}/api/menus/${id}`),
  },
  pages: {
    getAll: () => fetch(`${API_BASE_URL}/api/pages`),
    getBySlug: (slug: string) => fetch(`${API_BASE_URL}/api/pages/${slug}`),
    getHomepage: () => fetch(`${API_BASE_URL}/api/pages/homepage`),
  },
  alumniTestimonials: {
    getAll: () => fetch(`${API_BASE_URL}/api/alumni-testimonials`),
    getById: (id: string) => fetch(`${API_BASE_URL}/api/alumni-testimonials/${id}`),
  },
  tickets: {
    getAll: (token: string, params?: { status?: string; category?: string; page?: number }) => {
      const queryParams = new URLSearchParams();
      if (params?.status) queryParams.append('status', params.status);
      if (params?.category) queryParams.append('category', params.category);
      if (params?.page) queryParams.append('page', params.page.toString());
      return fetch(`${API_BASE_URL}/api/tickets?${queryParams}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
    },
    create: (token: string, data: TicketData) => fetch(`${API_BASE_URL}/api/tickets`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data),
    }),
    getById: (token: string, id: string) => fetch(`${API_BASE_URL}/api/tickets/${id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }),
    update: (token: string, id: string, data: Partial<TicketData>) => fetch(`${API_BASE_URL}/api/tickets/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data),
    }),
    delete: (token: string, id: string) => fetch(`${API_BASE_URL}/api/tickets/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    }),
  },
  settings: {
    getAll: () => fetch(`${API_BASE_URL}/api/settings/public`),
    getGrouped: () => fetch(`${API_BASE_URL}/api/settings/grouped`),
    getByKey: (key: string) => fetch(`${API_BASE_URL}/api/settings/${key}`),
    getByGroup: (group: string) => fetch(`${API_BASE_URL}/api/settings/group/${group}`),
  },
};

// Legacy API functions for backward compatibility
export const newsApi = {
  getAll: async (page: number = 1) => {
    const response = await apiClient.news.getAll(page);
    return response.json();
  }
};

export const announcementsApi = {
  getAll: async (page: number = 1) => {
    const response = await apiClient.announcements.getAll(page);
    return response.json();
  }
};

export const partnersApi = {
  getAll: async () => {
    const response = await apiClient.partners.getAll();
    return response.json();
  }
};

export const programsApi = {
  getAll: async () => {
    const response = await apiClient.programs.getAll();
    return response.json();
  }
};

export const servicesApi = {
  getAll: async () => {
    const response = await apiClient.services.getAll();
    return response.json();
  }
};

export const facilitiesApi = {
  getAll: async () => {
    const response = await apiClient.facilities.getAll();
    return response.json();
  }
};

export const contactsApi = {
  submit: async (data: ContactFormData) => {
    const response = await apiClient.contacts.submit(data);
    return response.json();
  }
};

export const contactInfosApi = {
  getAll: async () => {
    const response = await apiClient.contactInfos.getAll();
    return response.json();
  },
  getByType: async (type: string) => {
    const response = await apiClient.contactInfos.getByType(type);
    return response.json();
  }
};

export const academicCalendarApi = {
  getAll: async (params?: { academic_year?: string; semester?: string; event_type?: string }) => {
    const response = await apiClient.academicCalendar.getAll(params);
    return response.json();
  },
  getCurrent: async () => {
    const response = await apiClient.academicCalendar.getCurrent();
    return response.json();
  },
  getBySemester: async (semester: string) => {
    const response = await apiClient.academicCalendar.getBySemester(semester);
    return response.json();
  },
  getUpcoming: async () => {
    const response = await apiClient.academicCalendar.getUpcoming();
    return response.json();
  }
};

export const courseSchedulesApi = {
  getAll: async (params?: { program_id?: string; day?: string; academic_year?: string; semester?: string }) => {
    const response = await apiClient.courseSchedules.getAll(params);
    return response.json();
  },
  getCurrent: async () => {
    const response = await apiClient.courseSchedules.getCurrent();
    return response.json();
  },
  getByDay: async (day: string) => {
    const response = await apiClient.courseSchedules.getByDay(day);
    return response.json();
  },
  getByProgram: async (programId: string) => {
    const response = await apiClient.courseSchedules.getByProgram(programId);
    return response.json();
  }
};

export const menusApi = {
  getAll: async () => {
    const timestamp = Date.now();
    const response = await fetch(`${API_BASE_URL}/api/menus?_t=${timestamp}`);
    return response.json();
  },
  getById: async (id: string) => {
    const timestamp = Date.now();
    const response = await fetch(`${API_BASE_URL}/api/menus/${id}?_t=${timestamp}`);
    return response.json();
  }
};

export const pagesApi = {
  getAll: async () => {
    const response = await apiClient.pages.getAll();
    return response.json();
  },
  getBySlug: async (slug: string) => {
    const response = await apiClient.pages.getBySlug(slug);
    return response.json();
  },
  getHomepage: async () => {
    const response = await apiClient.pages.getHomepage();
    return response.json();
  }
};

export const alumniTestimonialsApi = {
  getAll: async () => {
    const response = await apiClient.alumniTestimonials.getAll();
    return response.json();
  },
  getById: async (id: string) => {
    const response = await apiClient.alumniTestimonials.getById(id);
    return response.json();
  }
};

export const ticketsApi = {
  getAll: async (token: string, params?: { status?: string; category?: string; page?: number }) => {
    const response = await apiClient.tickets.getAll(token, params);
    return response.json();
  },
  create: async (token: string, data: TicketData) => {
    const response = await apiClient.tickets.create(token, data);
    return response.json();
  },
  getById: async (token: string, id: string) => {
    const response = await apiClient.tickets.getById(token, id);
    return response.json();
  },
  update: async (token: string, id: string, data: Partial<TicketData>) => {
    const response = await apiClient.tickets.update(token, id, data);
    return response.json();
  },
  delete: async (token: string, id: string) => {
    const response = await apiClient.tickets.delete(token, id);
    return response.json();
  }
};

export interface NewsItem {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  slug: string;
  image?: string;
  is_published: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
  user?: {
    id: number;
    name: string;
  };
}

export interface AnnouncementItem {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  slug: string;
  is_published: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
  priority?: number;
}

export interface PartnerItem {
  id: number;
  name: string;
  logo: string;
  color: string;
  website?: string;
  description?: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  slug: string;
  description: string;
  icon: string;
  href?: string;
  color: string;
  bg_color: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface FacilityItem {
  id: number;
  title: string;
  slug: string;
  description: string;
  icon: string;
  features: string[];
  color: string;
  bg_color: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProgramItem {
  id: number;
  name: string;
  slug: string;
  description: string;
  curriculum?: string;
  career_prospects?: string;
  degree: string;
  duration_years: number;
  image?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface AcademicCalendarItem {
  id: number;
  title: string;
  description?: string;
  event_type: 'registration' | 'lecture' | 'mid_exam' | 'final_exam' | 'holiday' | 'graduation' | 'other';
  start_date: string;
  end_date: string;
  academic_year: string;
  semester: 'ganjil' | 'genap';
  is_active: boolean;
  priority: number;
  created_at: string;
  updated_at: string;
}

export interface CourseScheduleItem {
  id: number;
  course_name: string;
  course_code?: string;
  lecturer_name: string;
  day_of_week: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu' | 'Minggu';
  start_time: string;
  end_time: string;
  room: string;
  class_type: 'theory' | 'practice' | 'lab';
  academic_year: string;
  semester: 'ganjil' | 'genap';
  program_id?: number | null;
  program?: ProgramItem | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface PageItem {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  meta_title?: string;
  meta_description?: string;
  featured_image?: string;
  status: 'draft' | 'published';
  is_homepage: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface MenuItem {
  id: number;
  name: string;
  url?: string;
  parent_id?: number | null;
  order: number;
  parent?: MenuItem | null;
  children?: MenuItem[];
  created_at: string;
  updated_at: string;
}

export interface TestimonialItem {
  id: number;
  name: string;
  program: string;
  graduation_year: number;
  message: string;
  photo: string | null;
  created_at: string;
}

export interface TicketItem {
  id: number;
  title: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'academic' | 'facility' | 'financial' | 'technical' | 'other';
  user_id: number;
  assigned_to?: number | null;
  created_at: string;
  updated_at: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
  assignedAdmin?: {
    id: number;
    name: string;
    email: string;
  } | null;
}

export interface SettingItem {
  id: number;
  key: string;
  value: string;
  type: 'text' | 'textarea' | 'number' | 'boolean' | 'image';
  group: string;
  label: string;
  description?: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface StatisticsItem {
  value: number;
  suffix: string;
  label: string;
}

export interface StatisticsData {
  mahasiswa: StatisticsItem;
  dosen: StatisticsItem;
  kepuasan: StatisticsItem;
  mitra: StatisticsItem;
}

export const settingsApi = {
  getAll: async (): Promise<SettingItem[]> => {
    // Add timestamp to prevent caching
    const timestamp = Date.now();
    const response = await fetch(`${API_BASE_URL}/api/settings?_t=${timestamp}`);
    const result = await response.json();
    return result.data || result;
  },
  getGrouped: async (): Promise<Record<string, SettingItem[]>> => {
    const timestamp = Date.now();
    const response = await fetch(`${API_BASE_URL}/api/settings/grouped?_t=${timestamp}`);
    const result = await response.json();
    return result.data || result;
  },
  getByKey: async (key: string): Promise<SettingItem> => {
    const timestamp = Date.now();
    const response = await fetch(`${API_BASE_URL}/api/settings/${key}?_t=${timestamp}`);
    const result = await response.json();
    return result.data || result;
  },
  getByGroup: async (group: string): Promise<SettingItem[]> => {
    const timestamp = Date.now();
    const response = await fetch(`${API_BASE_URL}/api/settings/group/${group}?_t=${timestamp}`);
    const result = await response.json();
    return result.data || result;
  },
  // Helper to get value by key with default
  getValue: async (key: string, defaultValue: string = ''): Promise<string> => {
    try {
      const setting = await settingsApi.getByKey(key);
      return setting?.value || defaultValue;
    } catch {
      return defaultValue;
    }
  },
  // Get all settings as key-value object
  getAllAsObject: async (): Promise<Record<string, string>> => {
    const timestamp = Date.now();
    const response = await fetch(`${API_BASE_URL}/api/settings/public?_t=${timestamp}`);
    const result = await response.json();
    const data = result.data || result;
    
    // Handle both array of objects and object response
    if (Array.isArray(data)) {
      return data.reduce((acc, setting) => {
        acc[setting.key] = setting.value;
        return acc;
      }, {} as Record<string, string>);
    }
    // If data is already an object (key-value pairs)
    return data as Record<string, string>;
  },
  // Get statistics for homepage
  getStatistics: async (): Promise<StatisticsData> => {
    const timestamp = Date.now();
    const response = await fetch(`${API_BASE_URL}/api/settings/statistics?_t=${timestamp}`);
    const result = await response.json();
    return result.data || result;
  }
};

export default apiClient;