
export type Language = 'ar' | 'en';

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface NavLink {
  id: string;
  label: string;
}

export interface TranslationStrings {
  nav: {
    home: string;
    services: string;
    about: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  services: {
    title: string;
    items: Service[];
  };
  about: {
    title: string;
    description: string;
    experience: string;
  };
  contact: {
    title: string;
    name: string;
    email: string;
    message: string;
    send: string;
    phone: string;
    address: string;
  };
  footer: {
    rights: string;
  };
}
