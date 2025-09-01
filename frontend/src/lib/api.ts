const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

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
    submit: (data: any) => fetch(`${API_BASE_URL}/api/contacts`, {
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
  submit: async (data: any) => {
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
    const response = await apiClient.menus.getAll();
    return response.json();
  },
  getById: async (id: string) => {
    const response = await apiClient.menus.getById(id);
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

export default apiClient;