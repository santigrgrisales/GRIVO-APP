'use client';

import { ContactInfo } from '@/lib/types';
import { getWhatsAppUrl, getPhoneUrl, getInstagramUrl, getFacebookUrl } from '@/lib/utils';
import { MessageCircle, Phone, Instagram, Facebook } from 'lucide-react';

interface ContactBarProps {
  contact: ContactInfo;
  whatsappMessage?: string;
  primaryColor?: string;
}

export function ContactBar({ contact, whatsappMessage, primaryColor = '#25D366' }: ContactBarProps) {
  const buttons = [];

  if (contact.whatsapp) {
    buttons.push({
      key: 'whatsapp',
      href: getWhatsAppUrl(contact.whatsapp, whatsappMessage),
      icon: MessageCircle,
      label: 'WhatsApp',
      color: '#25D366',
      isPrimary: true,
    });
  }

  if (contact.phone) {
    buttons.push({
      key: 'phone',
      href: getPhoneUrl(contact.phone),
      icon: Phone,
      label: 'Llamar',
      color: '#FFFFFF',
      isPrimary: false,
    });
  }

  if (contact.instagram) {
    buttons.push({
      key: 'instagram',
      href: getInstagramUrl(contact.instagram),
      icon: Instagram,
      label: 'Instagram',
      color: '#E4405F',
      isPrimary: false,
    });
  }

  if (contact.facebook) {
    buttons.push({
      key: 'facebook',
      href: getFacebookUrl(contact.facebook),
      icon: Facebook,
      label: 'Facebook',
      color: '#1877F2',
      isPrimary: false,
    });
  }

  if (buttons.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      {/* Gradiente de fondo para legibilidad */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-transparent pointer-events-none" />

      <div className="relative flex items-center justify-center gap-3 px-4 pb-6 pt-8">
        {buttons.map((btn) => {
          const Icon = btn.icon;

          if (btn.isPrimary) {
            return (
              <a
                key={btn.key}
                href={btn.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white text-sm transition-transform active:scale-95"
                style={{ backgroundColor: btn.color }}
                aria-label={btn.label}
              >
                <Icon size={20} />
                <span>{btn.label}</span>
              </a>
            );
          }

          return (
            <a
              key={btn.key}
              href={btn.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-neutral-800/80 backdrop-blur-sm text-white transition-transform active:scale-95"
              aria-label={btn.label}
            >
              <Icon size={20} style={{ color: btn.color }} />
            </a>
          );
        })}
      </div>
    </div>
  );
}
